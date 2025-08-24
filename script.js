class Parquimetro{
    constructor(valor){
        this.valor = valor;
        this.tempo = 0;
        this.troco = 0;
    }

    validarValor(){
       if(this.valor < 1){
            return false;
       }
       return true;
    }

    calcularTempo(){
        if(this.valor ===1){
            this.tempo = 30;
    }
    else if(this.valor > 1 && this.valor < 1.75){
        this.tempo = 30;
    }
    else if(this.valor === 1.75){
        this.tempo = 60;
    }
    else if(this.valor > 1.75 && this.valor < 3){
        this.tempo = 60;
    }
    else if(this.valor === 3){
        this.tempo = 120;
    }
    else if(this.valor > 3){
        this.tempo = 120;
        }
    }

    calcularTroco(){
        if(this.tempo==30){
            this.troco = this.valor - 1;
        }
        else if(this.tempo==60){
            this.troco = this.valor - 1.75;
        }
        else if(this.tempo==120){
            this.troco = this.valor -3;
        }
        else if(this.valor==1 || this.valor== 1.75 || this.valor==3){
            this.valor = 0;
        }
    }

    resultado(){
        if(!this.validarValor()){
            return "Valor insuficiente. Insira um valor novamente."
        }
        this.calcularTempo();
        this.calcularTroco();

        return `Tempo de estacionamento: ${this.tempo} minutos.
            Troco total: R$ ${this.troco.toFixed(2)}`;
    }
}

function processar(){
    let valorDigitado = parseFloat(document.getElementById("valor").value);
  let p = new Parquimetro(valorDigitado);
  let msg = p.resultado();
  document.getElementById("resultado").innerText = msg;
}