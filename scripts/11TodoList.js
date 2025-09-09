let arr=[ {
  name:'make dinner',
  dueDate: '2025-07-14'
}, 
{
name:'eat dinner',
dueDate: '2025-07-14'
}];
renderToDoList()
function renderToDoList(){
   let htmlElem='';
  for(let i=0;i<arr.length;i++){
    const todoObject=arr[i];
    // const name=todoObject.name;
    // const dueDate=todoObject.dueDate;

    const {name,dueDate}=todoObject;
    
    const html=`<div>
    ${name}    </div>
    <div>${dueDate}</div> 
    <button class="delete-button" onclick="
    arr.splice(${i},1);
    renderToDoList();
    "
    >Delete</button>
`
    htmlElem +=html;
  }
  console.log(htmlElem);

   document.querySelector('.js-task-list')
    .innerHTML=htmlElem;

}
 





function addTask(){
  let task=document.querySelector('.js-input-task');
  let name=task.value;
  let dateElem=document.querySelector('.date-block');
  let dueDate=dateElem.value;
  arr.push({
    // name:name,
    // dueDate:dueDate
    name,dueDate});
  console.log(arr);
  task.value='';
  renderToDoList();
  
}
