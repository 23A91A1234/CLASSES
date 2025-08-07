function generate()
{
    let r=document.getElementsByTagName("input")[0].value;
    let c=document.getElementsByTagName("input")[1].value;
    let parent1=document.getElementsByTagName("body")[0];
    let table=document.createElement("table");
    console.log(table);
    parent1.appendChild(table);
    table.setAttribute("border","1");
    table.setAttribute("width","400px");
    table.setAttribute("height","400px") 

    for(let i=0;i<r;i++)
    {
        let tr=document.createElement("tr");
        let table_address=document.getElementsByTagName("table")[0];
        table.appendChild(tr);
        for(let j=0;j<c;j++)
        {
                let td=document.createElement("td");
                let tr_address=document.getElementsByTagName("tr")[i];
                td.setAttribute("style","background-color:red");
                tr_address.appendChild(td);
        }
    }
                let image=document.createElement("img");
                image.setAttribute("src","./0b44b7e52ee402b5cac4ea1b01484b41.gif");
                let a=document.getElementsByName("td")[0];
                a.appendChild(image);
    console.log()
}