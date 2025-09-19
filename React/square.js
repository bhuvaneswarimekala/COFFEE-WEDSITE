for(let i=0;i<7;i++){
    let row = " ";
    for(let j=0;j<9;j++){
        row = row+ "*";
        
    }
   console.log(row)
}




for(let i=1;i<7;i++){
    let row = " ";
    for(let j=1;j<i;j++){
        row = row + j;
        
    }
   console.log(row)
}

for(let i=0;i<7;i++){
    let row = " ";
    for(let j=0;j<i;j++){
        row = row + i++;
        
    }
   console.log(row)
}

for(let i=0;i<7;i++){
    let row = " ";
    for(let j=0;j<i;j++){
        row = row + "*" + i;
        
    }
   console.log(row);
}
