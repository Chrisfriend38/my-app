function Task({ task }) {


   
  return (
    <li>
      {task}
      <button onclick={() => handleDelete(task)}>Delete</button>
    </li>
  );

}


export default Task;