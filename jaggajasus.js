let input = prompt("welcome to this area kalkulator: \n1.Area of a Borgo. \n2. Area of a Tribhooj \n3. Area of a Britto \n4. Area of a Panchabhooj")

if(input=="1"){
    let l = prompt("Enter The Length of ur borgo");
    let result = l*l;
    alert(`The area of ur borgo is ${result} sq.unit`)
}
else if(input=="2"){
    let h = prompt("Enter the length of height of ur tribhooj");
    let b =prompt ("enter the length of base of ur tribhooj");
    let result = b*h*0.5;
    alert(`The area of ur tribhooj is ${result} sq. units`);

}
else if(input =="3"){
    const Pi = 3.141519;
    let r = prompt("plij enter the radius of ur britto ");
    let result = Pi*r*r;
    alert(` The area of ur britto is ${result} sq.units approximately`);

}
else if (input =="4"){
    let side =prompt(`plij enter the length of side of ur panchabhooj`);
    let result = (side**2)*1.72;
    alert(` the area of ur panchabhooj is ${result} sq.units`);
}