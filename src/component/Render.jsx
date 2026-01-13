import React from 'react'
const Render = () =>{
const Men1 = [
    'Creola Katherine Johnson: mathematician',];
    const Men2 = [
    'Mario Jose Molina-pasquel Henriquez: chemist',]; 
    const Men3 = [
        'Mohammad Abdus Salam: physicist',
    ];
    const Men4 = [
        'Parcy Lavon Julian: chemist',
    ];
    const Men5 =[
        'Subrahmanyan Chandrasekhar: astrophysicist'
    ];

    const Men = [Men1,Men2,Men3,Men4,Men5];
  return (
    <div>
        {Men.map((person,index) => (<p key=
        {index}
        >{person}</p>))}
        </div>
  )
}

export default Render




