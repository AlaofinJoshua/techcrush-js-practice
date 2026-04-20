let myProfile = {
    name: "Joshua",
    age: 25,
    country: "Nigeria",
    hobby: "Programming"
};

function displayProfile(person) {
    let description = person.name + " is a " + person.age + "-year-old from " + person.country + " who loves " + person.hobby + ".";
    console.log(description);
}

displayProfile(myProfile);