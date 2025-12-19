function mostrar() {
    var num = window.document.getElementById('txtn')
    var res = window.document.getElementById('txtsl')

    if (num.value.length == 0){
        window.alert('Digite um número!')
    } else {
        var n = Number(num.value)
        res.innerHTML = ''
        for (i = 1; i<= 10; i++) {
            var item = document.createElement('option')
            item.text = `${n} x ${i} = ${n*i}`
            res.appendChild(item)
           
        }
    }

}