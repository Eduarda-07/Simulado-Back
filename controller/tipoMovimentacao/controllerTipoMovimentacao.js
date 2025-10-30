/******************************************************************************************************
 * objetivo: controller responsável pela regra de negócio referente ao CROUD de tipo de movimentação
 * data: 30/10/25
 * autor: Eduarda Silva
 * versão: 1.0
 ******************************************************************************************************/

const message = require('../../modulo/config')

const tipoDAO = require('../../model/DAO/tipoMovimentacao.js')

const inserirTipo = async function (tipo, contentType){
    try {
        if (String(contentType).toLowerCase() == 'application/json'){
            if (
                tipo.tipo == '' || tipo.tipo == undefined || tipo.tipo == null || tipo.tipo.length > 45
            ) {
                return message.ERROR_REQUIRED_FIELD
                
            } else {
                let result = await tipoDAO.insertTipo(tipo)
                
                if (result) {
                    
                    let dados = {
                        status: true,
                        status_code: message.SUCCESS_CREATED_ITEM.status_code,
                        message: message.SUCCESS_CREATED_ITEM.message,
                        tipo: result
                    }
                    
                    return dados
                } else {
                    return message.ERROR_INTERNAL_SERVER_MODEL
                }
            }
            
        } else {
            return message.ERROR_CONTENT_TYPE
        }
    } catch (error) {

        console.log(error);
        
        return message.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

const atualizarCategoria = async function (id, categoria, contentType){
    try {
        if(String(contentType).toLowerCase() == 'application/json'){
            if (
                id              == ''  || id              == undefined || id             == null || isNaN(id)       || id <= 0  || 
                categoria.nome  == ''  || categoria.nome  == undefined || categoria.nome == null || categoria.nome.length > 255
               )
       
           {
               return message.ERROR_REQUIRED_FIELD //400
           }else{

               let resultCategoria = await tipoDAO.selectCategoriaById(parseInt(id))
               
               if(resultCategoria != false || typeof(resultCategoria) == 'object'){

                    if(resultCategoria.length > 0){

                        categoria.id = parseInt(id)

                        let result = await tipoDAO.updateCategoria(categoria)

                        if(result){
                            let dadosCategoria = {
                                status: true,
                                status_code: message.SUCCESS_UPDATED_ITEM.status_code,
                                message: message.SUCCESS_UPDATED_ITEM.message,
                                categoria: result
                            }
                            return dadosCategoria
                        }else{
                            return message.ERROR_INTERNAL_SERVER_MODEL //500
                        }

                    }else{
                        return message.ERROR_NOT_FOUND // 404
                    }
               }else{
                    return message.ERROR_INTERNAL_SERVER_MODEL //500
               }
           }
        }else{
            return message.ERROR_CONTENT_TYPE //415
        }

    } catch (error) {
        return message.ERROR_INTERNAL_SERVER_CONTROLLER //500
    }
}

const excluirCategoria = async function(id){
    try {
        if (id == '' || id == undefined || id == null || isNaN(id) || id <= 0) {
            return message.ERROR_REQUIRED_FIELD 
        } else {

            let resultCategoria = await tipoDAO.selectCategoriaById(parseInt(id))

            if(resultCategoria != false || typeof(resultCategoria) == 'object'){

                if (resultCategoria.length > 0) {
    
                    let result = await tipoDAO.deleteCategoria(parseInt(id))

                    if (result) {
                        return message.SUCCESS_DELETED_ITEM //200
                    } else {
                        return message.ERROR_INTERNAL_SERVER_MODEL //500
                    }
    
                } else {
                    return message.ERROR_NOT_FOUND //404
                }
            }else{
                return message.ERROR_INTERNAL_SERVER_MODEL //500
            }
        }
    } catch (error) {
        return message.ERROR_INTERNAL_SERVER_CONTROLLER //500
    }
}

const listarCategoria = async function(){
    try {

        let dadosCategoria = {}

        let resultCategoria = await tipoDAO.selectAllCategorias()

        if(resultCategoria != false || typeof(resultCategoria) == 'object'){
            if(resultCategoria.length > 0){
                dadosCategoria.status = true
                dadosCategoria.status_code = 200
                dadosCategoria.itens = resultCategoria.length
                dadosCategoria.categorias = resultCategoria
        
                return dadosCategoria

            }else{
                return message.ERROR_NOT_FOUND //404
            }
        }else{
            return message.ERROR_INTERNAL_SERVER_MODEL //500
        }
    } catch (error) {
        return message.ERROR_INTERNAL_SERVER_CONTROLLER //500
    }
}

const buscarCategoria = async function(id){
    
    try {

        if ( id === ""   ||   id === undefined || id === null  || isNaN(id)  || id <= 0 ) {
            
            return message.ERROR_REQUIRED_FIELD //400

        } else {

            let dadosCategoria = {}

            let result= await tipoDAO.selectCategoriaById(parseInt(id))

            if(result != false || typeof(result) == 'object'){

                if(result.length > 0){
                    dadosCategoria.status = true
                    dadosCategoria.status_code = 200
                    dadosCategoria.categoria = result
    
                    return dadosCategoria
                }else{
                    return message.ERROR_NOT_FOUND //404
                }
          
            }else{
                return message.ERROR_INTERNAL_SERVER_MODEL //500
            }
        }
    } catch (error) {
        return message.ERROR_INTERNAL_SERVER_CONTROLLER //500
    }
}

module.exports = {
    inserirTipo,
    atualizarCategoria,
    excluirCategoria,
    listarCategoria,
    buscarCategoria
}