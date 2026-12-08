// Callback function is a function that will run again after another

function xyz(){
    console.log('Hello World XYZ')
}

function wtf(cbfuction){
    console.log('hello World WTF')
    cbfuction()
}

wtf(xyz)

