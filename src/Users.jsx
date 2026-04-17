import {useState} from "react"

const userData=[{
    name:"ali",
    id: 2,
    age: 23,
    gender: "male",

},
{
    id : 1,
    name: "khan",
    age: 25,
    gender: "female",

},
];

const Users= ()=>{
    const [users, setUsers] = useState(userData);
    console.log(users);
    
    const addNewUser = ()=>{
        setUsers ([...users, { id: 4, name:"khan", age: 45, gender: "female"}]);

    };
return (
    <div className=""> 
        <button onClick={addNewUser}>Add new user</button>
    </div>
);


};
export default users;





