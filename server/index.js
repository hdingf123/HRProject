const express = require('express')
const cors = require('cors')
const pool = require('./db')

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

const TABLE_NAME = 't_hum_stuff'

const FIELD_MAP = {
  user_name: 'Stf_Code',
  cn_name: 'Stf_NameCn',
  sex: 'Stf_sex',
  mobile: 'Stf_Mobile',
  company_id: 'Stf_Adress',
  shop_role: 'Wt_WorkType',
  email: 'Stf_Email',
}

const SELECT_FIELDS = [
  'Stf_Id AS id',
  'Stf_Code AS user_name',
  'Stf_NameCn AS cn_name',
  'Stf_sex AS sex',
  'Stf_Mobile AS mobile',
  'Stf_Adress AS company_id',
  'Wt_WorkType AS shop_role',
  'Stf_Email AS email',
].join(', ')

const REQUIRED_FIELDS = ['user_name', 'cn_name', 'sex', 'mobile']
const OPTIONAL_FIELDS = ['company_id', 'shop_role', 'email']

const ALL_FIELDS = [...REQUIRED_FIELDS, ...OPTIONAL_FIELDS]

const DEFAULT_DEPARTMENT_CODE = '1'

function mapPayload(body) {
  const payload = {}
  ALL_FIELDS.forEach((field) => {
    if (body[field] !== undefined) {
      const column = FIELD_MAP[field] || field
      payload[column] = body[field]
    }
  })
  return payload
}

app.get('/api/employees', async (req, res) => {
  try {
    const [rows] = await pool.query(`SELECT ${SELECT_FIELDS} FROM ${TABLE_NAME}`)
    res.json(rows)
  } catch (error) {
    res.status(500).json({ message: '无法读取员工数据', error: error.message })
  }
})

app.get('/api/employees/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(`SELECT ${SELECT_FIELDS} FROM ${TABLE_NAME} WHERE Stf_Id = ?`, [req.params.id])
    if (rows.length === 0) {
      return res.status(404).json({ message: '未找到对应员工' })
    }
    res.json(rows[0])
  } catch (error) {
    res.status(500).json({ message: '无法读取员工数据', error: error.message })
  }
})

app.post('/api/employees', async (req, res) => {
  try {
    const missing = REQUIRED_FIELDS.filter((field) => !req.body[field])
    if (missing.length > 0) {
      return res.status(400).json({ message: `${missing.join(', ')} 为必填字段` })
    }
    const payload = mapPayload(req.body)
    if (!payload.Dpt_DptCode) {
      payload.Dpt_DptCode = DEFAULT_DEPARTMENT_CODE
    }
    const columns = Object.keys(payload).map((field) => FIELD_MAP[field] || field)
    const values = Object.values(payload)
    const placeholders = columns.map(() => '?').join(', ')
    const [result] = await pool.query(
      `INSERT INTO ${TABLE_NAME} (${columns.join(', ')}) VALUES (${placeholders})`,
      values
    )
    const [rows] = await pool.query(`SELECT ${SELECT_FIELDS} FROM ${TABLE_NAME} WHERE Stf_Id = ?`, [result.insertId])
    res.status(201).json(rows[0])
  } catch (error) {
    res.status(500).json({ message: '创建员工失败', error: error.message })
  }
})

app.put('/api/employees/:id', async (req, res) => {
  try {
    const [existingRows] = await pool.query(`SELECT * FROM ${TABLE_NAME} WHERE Stf_Id = ?`, [req.params.id])
    if (existingRows.length === 0) {
      return res.status(404).json({ message: '未找到对应员工' })
    }
    const payload = mapPayload(req.body)
    const columns = Object.keys(payload)
    if (columns.length === 0) {
      return res.status(400).json({ message: '未提供需要更新的字段' })
    }
    const updates = columns.map((field) => `${FIELD_MAP[field] || field} = ?`)
    const values = Object.values(payload)
    values.push(req.params.id)
    await pool.query(`UPDATE ${TABLE_NAME} SET ${updates.join(', ')} WHERE Stf_Id = ?`, values)
    const [rows] = await pool.query(`SELECT ${SELECT_FIELDS} FROM ${TABLE_NAME} WHERE Stf_Id = ?`, [req.params.id])
    res.json(rows[0])
  } catch (error) {
    res.status(500).json({ message: '更新员工失败', error: error.message })
  }
})

app.delete('/api/employees/:id', async (req, res) => {
  try {
    const [result] = await pool.query(`DELETE FROM ${TABLE_NAME} WHERE Stf_Id = ?`, [req.params.id])
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: '未找到对应员工' })
    }
    res.status(204).send()
  } catch (error) {
    res.status(500).json({ message: '删除员工失败', error: error.message })
  }
})

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1')
    res.json({ status: 'ok' })
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message })
  }
})

app.listen(PORT, () => {
  console.log(`Employee API server is running at http://localhost:${PORT}`)
})

