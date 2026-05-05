
const UsuarioService = require("../../serves/UsuarioServes");
class UsuarioController{
       constructor()
       {
              this.UsuarioService = new UsuarioService()
              this.index = this.index.bind(this);
       }

       async index(req, res){
              const usuarios = await this.UsuarioService.buscarUsuario(req.params.id)
              res.render("Usuario/UsuarioView",{ usuarios}) 
       }

}
module.exports =new UsuarioController()
      