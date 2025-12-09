var result;
function calculate(a,b,op){
    if (op == '+'){
        result = a+b;
    }
    else if (op == '-'){
        result = a-b;
    }
    else if (op == '*'){
        result = a*b;
    }
    else if (op == '/'){
        if (b==0){
            result = "Không thể chia cho 0!"
        }else{
            result = a/b;
        }
    }
    else{
        result = "Invalid Operator";
    }
    console.log (result)
}

calculate(5, 0, '/');