import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { currentUser } from "../Redux/Actions/UserActions"
import Card from 'react-bootstrap/Card';


const Profil = () => {
  const dispatch=useDispatch()
  useEffect(()=>{
     dispatch(currentUser())
  },[])
  const user =useSelector(state=>state.UserReducer.user)
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Body>
        <Card.Title>{user.name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{user.email}</Card.Subtitle>
      </Card.Body>
    </Card>
  )
}

export default Profil
