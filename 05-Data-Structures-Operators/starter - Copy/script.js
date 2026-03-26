  // const game = {
  // team1: 'Bayern Munich',
  // team2: 'Borrussia Dortmund',
  // players: [
  // [
  // 'Neuer',
  // 'Pavard',
  // 'Martinez',
  // 'Alaba',
  // 'Davies',
  // 'Kimmich',
  // 'Goretzka',
  // 'Coman',
  // 'Muller',
  // 'Gnarby',
  // 'Lewandowski',
  // ],
  // [
  // 'Burki',
  // 'Schulz',
  // 'Hummels',
  // 'Akanji',
  // 'Hakimi',
  // 'Weigl',
  // 'Witsel',
  // 'Hazard',
  // 'Brandt',
  // 'Sancho',
  // 'Gotze',
  // ],
  // ],
  // score: '4:0',
  // scored: ['Lewandowski', 'Gnarby', 'Lewandowski',
  // 'Hummels'],
  // date: 'Nov 9th, 2037',
  // odds: {
  // team1: 1.33,
  // x: 3.25,
  // team2: 6.5,
  // },
  // };

  // challenge 2
  // for (const item of game.scored.entries()){
  //   console.log(`Goal ${item[0] + 1}: ${item[1]}`);
  // }
  // for (const [i , el] of game.scored.entries()){
  //   console.log(`Goal ${i + 1}: ${el}`);
  // }

  // //  2-
  // const oddss = Object.values(game.odds);
  // let average = 0;
  // for (const item of oddss){
  //   average += item ;
  // }
  // average /= oddss.length;
  // console.log(average);

  // // 3-

  // for (const [team, odd] of Object.entries(game.odds)) {
  //   console.log(game[team]);
  //   const teamStr = team === 'x' ? 'draw' : `victory ${game[team]}`;
  //   console.log(`Odd of ${teamStr} ${odd}`);
  // }

  // let scores = {};
  // for (const team of game.scored) {
  //   scores[team] ? scores[team]++ : (scores[team]=1) ;
  // }
  // console.log(scores);
  

  // challenge 1

  // // 1-
  // const [players1,players2] = game.players;
  // console.log(players1);
  // console.log(players2);

  // // 2-
  // const [gk1 , ...other1] =  players1 ;
  // const [gk2 , ...other2] =  players2 ;
  // console.log(gk1, other1);
  // console.log(gk2, other2);

  // // 3-
  // const allPlayers = [...players1 , ...players2];
  // console.log(allPlayers);
 
  // // 4-
  // const playersFinall = [...players1 ,'Thiago', 'Coutinho' , 'Perisic'];
  // console.log(playersFinall);

  // // 5-
  // const {team1 , x:drow , team2} = game.odds;
  // console.log(team1, drow, team2);

  // // 6-
  // const printGoals = (...player) =>{
  //   console.log(player);
  //   console.log(`${player.length} goals were scored`);
  // }
  // printGoals('Lewandowski', 'Gnarby', 'Lewandowski')
  // printGoals(...game.scored)


//   const gameEvents = new Map([
//     [17, '⚽ GOAL'],
//     [36, '� Substitution'],
//     [47, '⚽ GOAL'],
//     [61, '� Substitution'],
//     [64, '� Yellow card'],
//     [69, '� Red card'],
//     [70, '� Substitution'],
//     [72, '� Substitution'],
//     [76, '⚽ GOAL'],
//     [80, '⚽ GOAL'],
//     [92, '� Yellow card'],
//     ]);

//     // 1-  Create an array 'events' of the different game events that happened (no duplicates)
//     const events = new Set([...gameEvents.values()]);
//     console.log(events);
//     const errEvents = [...events];
//     console.log(errEvents);

//     //  2-  After the game has finished, is was found that the yellow card from minute 64 was unfair. So remove this event from the game events log.
//     gameEvents.delete(64);
//     console.log(gameEvents);

//     // 3- . Compute and log the following string to the console: "An event happened, on average, every 9 minutes" (keep in mind that a game has 90 minutes)

//     console.log(`An event happened, on average, every ${90 / gameEvents.size} minutes`);
//     const time = [...gameEvents.keys()].pop();
//     console.log(`An event happened, on average, every ${time / gameEvents.size} minutes`);
    
// //     4. Loop over 'gameEvents' and log each element to the console, marking 
// //       whether it's in the first half or second half (after 45 min) of the game, like this:
// //         [FIRST HALF] 17: ⚽ GOAL

//     for (const [key , value] of gameEvents.entries()){
//       const massage = key <= 45  ? `[FIRST HALF] ${key} : ${value}` : `[SECOND HALF] ${key} : ${ value}`;
//       console.log(massage);
//     }



// challenge 4

// Write a program that receives a list of variable names written in underscore_case
// and convert them to camelCase.
// The input will come from a textarea inserted into the DOM (see code below to
// insert the elements), and conversion will happen when the button is pressed.
// Test data (pasted to textarea, including spaces):
// underscore_case
// first_name
// Some_Variable
// calculate_AGE
// delayed_departure
// Should produce this output (5 separate console.log outputs):
// underscoreCase ✅
// firstName ✅✅
// someVariable ✅✅✅
// calculateAge ✅✅✅✅
// delayedDeparture ✅✅✅✅✅
// Hints:
// § Remember which character defines a new line in the textarea 😉
// § The solution only needs to work for a variable made out of 2 words, like a_b
// § Start without worrying about the ✅. Tackle that only after you have the variable
// name conversion working 😉
// § This challenge is difficult on purpose, so start watching the solution in case
// you're stuck. Then pause and continue!
// Afterwards, test with your own test data!

document.body.append(document.createElement('textarea'));
document.body.append(document.createElement('button'));
document.querySelector("button").addEventListener('click' ,() => {
  const text = document.querySelector('textarea').value;
  const textArray = text.split('\n');
  for (const [i,text] of textArray.entries()) {
    
    const [first , second ] = text.toLowerCase().trim().split('_');
    // const result = first + second.charAt(0).toUpperCase() + second.slice(1);
    const result = `${first}${second.replace(second[0],second[0].toUpperCase())}`;
    console.log(`${result.padEnd(20)}${'✅'.repeat(i+1)}`);
  }
})

const rev = (n) => {
  let str = n.split(',');
  console.log(str);
  
  for (const m of str){
    const x = m.indexOf('_');
    m.split('_');
    const t = `${m.slice(0 , x)}${m[x+1].toUpperCase()}${m.slice(x+2)}`;
    console.log(t);
  }
}

rev('first_name,Some_Variable,calculate_AGE,delayed_departure');