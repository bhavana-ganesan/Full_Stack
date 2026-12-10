import React from 'react'
import Child from './Child'
const Parent = () => {
  return (
    <div>
        <Child name="Bhavana"
        email="bhavana.g2025eee@sece.ac.in"
        mobile={9345950503}
        mark={[99,98,97,96]}
        dept={{
            PL : "JavaScript",
            Stack : "MERN"
        }}
        isActive={true}
        />

        <Child name="Varshana"
        email="varshana12@gmail.com"
        mobile={9976327060}
        mark={[99,98,97,96]}
        dept={{
            PL : "JavaScript",
            Stack : "MERN"
        }}
        isActive={false}
        />

    </div>
  )
}

export default Parent