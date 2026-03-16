let destinations = [];
let editIndex = -1;

function addDestination() {

    let name = document.getElementById("name").value;
    let country = document.getElementById("country").value;

    let data = { name, country };

    if (editIndex === -1) {
        destinations.push(data);
    }
    else {
        destinations[editIndex] = data;
        editIndex = -1;
    }

    document.getElementById("name").value = "";
    document.getElementById("country").value = "";

    displayDestinations();
}

function displayDestinations() {

    let table = document.getElementById("destinationList");
    table.innerHTML = "";

    destinations.forEach((d, index) => {

        table.innerHTML += `
<tr>
<td>${d.name}</td>
<td>${d.country}</td>
<td>
<button class="edit" onclick="editDestination(${index})">Edit</button>
<button class="delete" onclick="deleteDestination(${index})">Delete</button>
</td>
</tr>
`;

    });
}

function editDestination(index) {

    let d = destinations[index];

    document.getElementById("name").value = d.name;
    document.getElementById("country").value = d.country;

    editIndex = index;
}

function deleteDestination(index) {

    destinations.splice(index, 1);
    displayDestinations();

}