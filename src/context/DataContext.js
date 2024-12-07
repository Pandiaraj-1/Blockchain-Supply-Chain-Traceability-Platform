import { createContext, useEffect, useState } from "react";


export const Dcontext = createContext()


function DataContext(props) {

    const [currentUser, setCurrentUser] = useState(null)
    const [isAuth, setIsAuth] = useState(null)
    const [isAdmin, setIsAdmin] = useState(null)
    const [isManufacturer, setIsManufacturer] = useState(null)
    const [isReceiver, setIsReceiver] = useState(null)
    const [isCheckpoint1, setIsCheckpoint1] = useState(null)
    const [isCheckpoint2, setIsCheckpoint2] = useState(null)


    useEffect(()=>{
        fetch(`${process.env.REACT_APP_BACKEND_URL}/check-auth`, {
            method: 'GET',
            credentials: 'include'
        })
        .then(res=>res.json())
        .then(data=>{
            if(data.success){
                setIsAuth(true)
                setCurrentUser(data.User)
            }
            else{
                // setCurrentUser([])
                setIsAuth(false)
            }
        })
        .catch(err=>{
            // setCurrentUser([])
            setIsAuth(false)
            console.log('Trouble in connecting to the Server: ',err)
            alert("Trouble in connecting to the Server! Please try again later.")
        })


    },[])


    useEffect(()=>{
        if(currentUser!==null){
            setIsAuth(true)
            if(currentUser.role==='admin'){
                setIsAdmin(true)
                setIsManufacturer(false)
                setIsReceiver(false)
                setIsCheckpoint1(false)
                setIsCheckpoint2(false)
            }
            else if(currentUser.role==='manufacturer'){
                setIsAdmin(false)
                setIsManufacturer(true)
                setIsReceiver(false)
                setIsCheckpoint1(false)
                setIsCheckpoint2(false)
            }
            else if(currentUser.role==='receiver'){
                setIsAdmin(false)
                setIsManufacturer(false)
                setIsReceiver(true)
                setIsCheckpoint1(false)
                setIsCheckpoint2(false)
            }
            else if(currentUser.role==='checkpoint1'){
                setIsAdmin(false)
                setIsManufacturer(false)
                setIsReceiver(false)
                setIsCheckpoint1(true)
                setIsCheckpoint2(false)
            }
            else if(currentUser.role==='checkpoint2'){
                setIsAdmin(false)
                setIsManufacturer(false)
                setIsReceiver(false)
                setIsCheckpoint1(false)
                setIsCheckpoint2(true)
            }
        }
        else{
            setIsAuth(false)
            setIsAdmin(false)
            setIsManufacturer(false)
            setIsReceiver(false)
            setIsCheckpoint1(false)
            setIsCheckpoint2(false)
        }
    }, [currentUser])


    const data ={currentUser, isAuth, isAdmin, isManufacturer, isReceiver, isCheckpoint1, isCheckpoint2}

  return (
    <Dcontext.Provider value={data}>
        {props.children}
    </Dcontext.Provider>
  )
}

export default DataContext