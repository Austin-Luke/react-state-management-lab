import { useState } from 'react'
import './app.css'

const App = () => {

  // creating state variables 
  const [team, setTeam] = useState([])

  const [money, setMoney] = useState(100)

  const [zombieFighters, setZombieFighters] = useState([
    {
      id: 1,
      name: 'Survivor',
      price: 12,
      strength: 6,
      agility: 4,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png',
    },
    {
      id: 2,
      name: 'Scavenger',
      price: 10,
      strength: 5,
      agility: 5,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png',
    },
    {
      id: 3,
      name: 'Shadow',
      price: 18,
      strength: 7,
      agility: 8,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png',
    },
    {
      id: 4,
      name: 'Tracker',
      price: 14,
      strength: 7,
      agility: 6,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png',
    },
    {
      id: 5,
      name: 'Sharpshooter',
      price: 20,
      strength: 6,
      agility: 8,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png',
    },
    {
      id: 6,
      name: 'Medic',
      price: 15,
      strength: 5,
      agility: 7,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png',
    },
    {
      id: 7,
      name: 'Engineer',
      price: 16,
      strength: 6,
      agility: 5,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png',
    },
    {
      id: 8,
      name: 'Brawler',
      price: 11,
      strength: 8,
      agility: 3,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png',
    },
    {
      id: 9,
      name: 'Infiltrator',
      price: 17,
      strength: 5,
      agility: 9,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png',
    },
    {
      id: 10,
      name: 'Leader',
      price: 22,
      strength: 7,
      agility: 6,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png',
    },
  ]
  )

  // ----------------------------------------------------------------
  // EX 6: 
  // add an event handler that takes a fighter object as an argument
  // it will be triggered 'on click' of the add button

  const handleAddFighter = (fighter) => {
    if (money < fighter.price) {
      console.log('Not enough money!')
      // this message is displayed if the user does not have sufficient funds 
      // to add the chosen fighter to their team
      return
    }

    setMoney(m => m - fighter.price)
    // subtracts the price of the fighter from the user's existing bank total

    setTeam(t => [...t, fighter])
    // the above spread operator allows us to update state properly 
    // and without causing visual jank on the user's end
    // (adding the fighter to their team)

    setZombieFighters(list => list.filter(f => f.id !== fighter.id))
    // this updates the available zombie fighters shown to the user
    // by filtering out (via ID) the ones already purchased 
    // (it checks the all the fighters' IDs against the one we just purchased)

  }

  // --------------------------------------------------------------------------
  // EX 11: 
  // add an event handler which 'on click' allows the user to remove fighters from their team

  const handleRemoveFighter = (fighter) => {
    setTeam(t => t.filter(f => f.id !== fighter.id))
    // virtually the same operation as above, except now we are updating the user's team 
    // to show all their fighters except the one with matching ID (as clicked)

    setZombieFighters(list => {

      if (list.some(f => f.id === fighter.id)) return list
      return [...list, fighter].sort((a, b) => a.id - b.id)
      // updates the fighters available for purchase to now re-include the one just removed 

    })

    setMoney(m => m + fighter.price)
    // m is the user's total bank, now updated to show the refund of selected fighter's cost

  }

  // ---------------------------------------------------------------------------------
  // EXs 8 & 9: 
  // Non-state variables are used here because we do not to trigger re-renders to calculate the below values
  // using state variables (when unnecessary) can cause complications when executing the code

  const totalStrength = team.reduce((sum, f) => sum + f.strength, 0)
  const totalAgility = team.reduce((sum, f) => sum + f.agility, 0)
  const totalCost = team.reduce((sum, f) => sum + f.price, 0)
  // all three of these values will increase/decrease immediately 
  // upon addition or removal of a fighter from the user's team (respective button clicks)


  // ---------------------------------------------------------------------------------
  // EXs 4 & 5: 
  // displaying the provided list of zombie fighters, 
  // adding an 'add' button for the user to click, 
  // and also showing relevant values to the user
  // &
  // EX 7 & 10:
  // checking to see if the user's team has any fighters,
  // displaying the user's team,
  // and adding a 'remove' button for the user to click

  return (
    <>
      <h1>Zombie Fighters</h1>


      <h2>Available Funds: ${money}</h2>

      <h2>
        -- Total Value of Team --
      </h2>

      <h3>Cost: ${totalCost} </h3>
      <h3>Strength: {totalStrength} </h3>
      <h3>Agility: {totalAgility}</h3>
      {/* displaying values from EXs 8 & 9 in the UI */}
      <h2>---------------------------</h2>


      <h2>Choose your fighters here:</h2>
      <ul className="fighters">
        {zombieFighters.map(f => (

          <li key={f.id} className="card">
            {/* key helps React to identify which elements in a list have changed */}

            <div><strong>{f.name}</strong></div>
            {/* 'strong' emboldens selected text */}
            <div>Price: {f.price}</div>
            <div>Strength: {f.strength}</div>
            <div>Agility: {f.agility}</div>
            <button onClick={() => handleAddFighter(f)} disabled={money < f.price}>
              {money < f.price ? 'Too Expensive' : 'Add'}
              {/* ternary operator within 'add' button to evaluate affordability of chosen fighter */}
            </button>
          </li>
        ))}
      </ul>


      <h2>This is your Team:</h2>
      {team.length === 0 ? (
        <p>Pick some team members!</p>
      ) : (
        // another ternary operator; this one either displays a message to the user or their team
        <ul className="team">
          {team.map(member => (
            <li key={member.id} className="card">
              <div><strong>{member.name}</strong></div>
              <div>Price: {member.price}</div>
              <div>Strength: {member.strength}</div>
              <div>Agility: {member.agility}</div>
              <button onClick={() => handleRemoveFighter(member)}>Remove</button>
              {/* the 'remove' button added to fighters on the user's team */}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default App
// designates 'App' as the main export of this file