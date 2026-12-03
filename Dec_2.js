let input =
  "rygvvyyroyyoyggoyrryyyooorrrorovyryyvvvggygyryggyygvyggovogyoyrrrvgyyyogyvyyggvgrgryoygryorrroooyryogovyyyvgvoyoyrryyggrrvggyrogyvrgyoygvovvovvoyvrgrogoogrygvrgooyyrggvgyvvyoyggogogoyovroovovyrvrooyrgoggooyoyrrryygooyyoygrygvygvrooyvooogoyyyrogrrryvvoroyygyyygrryggryyrrroyogovoooyvyyooyyoooovvvyvoyryrrgyogorooooyryovygvvvorogrogogoyggvyvyyvovoggyoorvrvgoggoyrgygvggvrvygvyyvggvoogvrggrgyyroogooyoorgrovrggooggryovyyrorrvryrygorrgrrryooovorovvyryvyoooggovrggogoooyygvoyrgygygyrorogyovryoovroogogrrgryrogyvgryyyoyyyggggogrygvygvgryroovgogroovgrogyvyryggvvgrvrrgvryryrvgygyyoyooyvvygyvyrgvgyggoooovrroyvyoovyyggoggovovgooyrogoyorvyogygorgroyvoyoyygyryrrgyrygyogyyggorgoooorrorvrggyoogyvovogovygyygvorggyggrrgyyvvovgrryoggyggrogoyvgvyyrrgvgovryogyryyyyyyrvyvyvyygygyroovoyyrroryrvvvryrygogyovroyvgyrrryvgvogvyvgrooyrryyygyyyyygvvyygovororgvgvoorgyyggoyyvgyrvrvgyyrvgyoygvvrgygoygryorgyvoygyyrrvyyoygyryogogggvvogvgygrygogovrvvogvrrygooggvroygyoyoryygorvovgrrygvgyoyovggoogyrryrgvvyrvgoyyovoyoyrooyoyyyyovyrgyorvgovyygyyoooyovvyoyoorroryrygyooryyyvrovooyrr";

function getPosition(positions) {
  let str = "roygbv";
  let count = 0;

  for (let i = 0; i < positions.length; i++) {
    while (true) {
      str = str.slice(1) + str.charAt(0);
      count++;

      if (str[0] == positions[i]) {
        break;
      }
    }
  }

  return count;
}

function newOrder(track) {
  let serial = "rvbgyo";

  let revisedInput = "";

  for (let i = 0; i < serial.length; i++) {
    let count = 0;

    for (let j = 0; j < track.length; j++) {
      if (track[j] == serial[i]) {
        count++;
      }
    }
    for (let j = 1; j <= count; j++) {
      revisedInput += serial[i];
    }
  }
  return revisedInput;
}

console.log(getPosition(newOrder(input)));
