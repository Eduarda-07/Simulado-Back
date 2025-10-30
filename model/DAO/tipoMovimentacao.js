/***************************************************************************************************
 * objetivo: criar a comunicação com o banco de dados, para fazer o CRUD de Tipo de movimentação
 * data: 30/10/25
 * autor: Eduarda Silva
 * versão: 1.1
 **************************************************************************************************/

// import da biblioteca do prisma client para executar os scripts SQL
const { PrismaClient } = require('@prisma/client')
const e = require('cors')

// instancia a biblioteca do prisma/client
const prisma = new PrismaClient()

// função para inserir uma nova categoria
const insertTipo = async function(tipo) {
    try {
        let result = await prisma.$executeRaw `INSERT INTO tbl_tipo_movimentacao (tipo) VALUES (${tipo.tipo})`
        
        if (result > 0){
            let ultimoId =  await prisma.$queryRawUnsafe(`SELECT LAST_INSERT_ID() AS id`)

            let idGerado = ultimoId[0].id

            return {
                id: Number(idGerado), 
                tipo: tipo.tipo
            }
           
          
        }else{
            return false
        }

    } catch (error) {
        console.log(error);
        
        return false
    }
}



// função para atualizar uma categoria existente
const updateTipo = async function(tipo) {
    try {
        let sql = `UPDATE tbl_tipo_movimentacao
                   SET nome = '${tipo.tipo}'
                   WHERE id = ${tipo.id}`

        let result = await prisma.$executeRawUnsafe(sql)

        if (result > 0){

            return {
                tipo: tipo.tipo
            }
           
          
        }else{
            return false
        }

    } catch (error) {
        console.log(error)
        return false
    }
}

// função para deletar uma categoria existente
const deleteTipo = async function(id) {
    try {
        let sql = `DELETE FROM tbl_tipo_movimentacao WHERE id = ${id}`

        let result = await prisma.$queryRawUnsafe(sql)

        if (result)
            return true
        else
            return false
    } catch (error) {
        console.log(error)
        return false
    }
}

// função para retornar todas as categorias
const selectAllTipos = async function() {
    try {
        let sql = 'SELECT * FROM tbl_tipo_movimentacao ORDER BY id DESC'

        let result = await prisma.$queryRawUnsafe(sql)

        if (result)
            return result
        else
            return false
    } catch (error) {
        console.log(error)
        return false
    }
}

// função para buscar uma categoria pelo id
const selectTipoById = async function(id) {
    try {
        let sql = `SELECT * FROM tbl_tipo_categoria WHERE id = ${id}`

        let result = await prisma.$queryRawUnsafe(sql)

        if (result)
            return result
        else
            return false
    } catch (error) {
        console.log(error)
        return false
    }
}

// exporta as funções para uso externo
module.exports = {
    insertTipo,
    updateTipo,
    deleteTipo,
    selectAllTipos, 
    selectTipoById
}