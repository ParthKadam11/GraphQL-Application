import { gql} from '@apollo/client'
import { useQuery } from '@apollo/client/react'
import './App.css'

const QUERY = gql`
  query GetTodos{
    getTodos{
      title
      completed
      user {
        name
      }
    }
  }
`

interface Todo {
  id: string;
  title: string;
  completed: boolean;
  user: {
    name: string;
  };
}

interface GetTodosData {
  getTodos: Todo[];
}


function App() {
const {data, loading} = useQuery<GetTodosData>(QUERY);
if(loading) return <h1>Loading...</h1>
console.log(data);
return (
  <div className='App'> 
      <table>
        <tbody>
          {data && data.getTodos.map((todo)=>(<tr key={todo.id}>
              <td>{todo.title}</td>
              <td>{todo.user.name}</td>
            </tr>))
          }
        </tbody>
    </table>
  </div>
);
}

export default App;
