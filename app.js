let person = {}

function addData(){

person.name = document.getElementById('name').value ;

person.age = document.getElementById('age').value ;

person.email = document.getElementById('email').value ;

person.rollNo = document.getElementById('rollNo').value ;

person.date = document.getElementById('date').value ;

person.batch = document.getElementById('batch').value ;

document.getElementById('output').textContent = `Data Added!{ ${person.name} ${person.age} ${person.email}
${person.rollNo} ${person.date} ${person.batch} }` ;

}

function showKeys(){
document.getElementById('output').textContent = Object.keys(person)

}

function showValues(){
    document.getElementById('output').textContent = Object.values(person)
}