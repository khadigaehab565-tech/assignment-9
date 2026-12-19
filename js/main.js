

var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber")
var emailAddressInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var favoriteInput = document.getElementById("isFavorite");
var emergencyInput = document.getElementById("isEmergency");
var imageInput = document.getElementById("photoInput");
var selectedImage = "";

imageInput.addEventListener("change", function () {

    var file = imageInput.files[0];

    if (file) {

        var reader = new FileReader();

        reader.onload = function () {

            selectedImage = reader.result;

        };

        reader.readAsDataURL(file);

    }

});
var rowData = document.getElementById("rowData");

var nameRegex = /^[A-Za-z\u0600-\u06FF ]{2,}$/;

var phoneRegex = /^01[0125][0-9]{8}$/;

var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

var contactList = []

var contactDataFromLocalStorage =  localStorage.getItem("contactData")

if (contactDataFromLocalStorage) {

contactList = JSON.parse(contactDataFromLocalStorage)
displayContact()
}

function validateContact() {

    var name = fullNameInput.value.trim();

    var phone = phoneNumberInput.value.trim();

    var email = emailAddressInput.value.trim();


    if (name == "") {

        Swal.fire({
            title: "Required!",
            text: "Please enter your name.",
            icon: "warning"
        });

        return false;
    }


    if (!nameRegex.test(name)) {

        Swal.fire({
            title: "Invalid Name!",
            text: "Name should contain letters only.",
            icon: "warning"
        });

        return false;
    }


    if (phone == "") {

        Swal.fire({
            title: "Required!",
            text: "Please enter your phone number.",
            icon: "warning"
        });

        return false;
    }


    if (!phoneRegex.test(phone)) {

        Swal.fire({
            title: "Invalid Phone!",
            text: "Please enter a valid Egyptian mobile number.",
            icon: "warning"
        });

        return false;
    }


    if (email != "" && !emailRegex.test(email)) {

        Swal.fire({
            title: "Invalid Email!",
            text: "Please enter a valid email address.",
            icon: "warning"
        });

        return false;
    }


    return true;

}

function addContact(){
  if (validateContact() == false) {
        return;
    }
var contactObject = {
name: fullNameInput.value,
phoneNumber: phoneNumberInput.value,
emailAddress: emailAddressInput.value,
address: addressInput.value,
group: groupInput.value,
notes: notesInput.value,
favorite: favoriteInput.value,
emergency: emergencyInput.value,
image: selectedImage, 

};

contactList.push(contactObject);

displayContact()
clearForm()

localStorage.setItem("contactData", JSON.stringify(contactList) );
Swal.fire({
    title: "Added Successfully!",
    text: "Contact has been added successfully.",
    icon: "success"
});

}

function displayContact(){
    var box = ""
    for (var i = 0;  i< contactList.length; i++ ) {
            var contactPhoto = "";

if (contactList[i].image) {
    contactPhoto = `<img src="${contactList[i].image}" alt="Contact Photo">`;
} else {
    contactPhoto = `<i class="fas fa-user"></i>`;
}
box +=  `

   <div class="col-md-6">

                <div class="contact-card">

                    <div class="contact-header">

                        <div class="contact-avatar bg-danger">
    ${contactPhoto}
</div>
                        <div class="contact-info">
                            <h4>${contactList[i].name}</h4>
                        </div>

                    </div>

                    <div class="contact-details">

                        <div class="contact-detail phone">
                            <i class="fas fa-phone"></i>
                            <span>${contactList[i].phoneNumber}</span>
                        </div>

                        <div class="contact-detail email">
                            <i class="fas fa-envelope"></i>
                            <span>${contactList[i].emailAddress}</span>
                        </div>

                        <div class="contact-detail address">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${contactList[i].address}</span>
                        </div>

                    </div>

                    <div class="contact-tags">
                        <span class="tag other">
                            ${contactList[i].group}
                        </span>
                    </div>

                    <div class="contact-actions">

                      <a
    href="tel:${contactList[i].phoneNumber}"
    class="contact-action call"
    title="Call"
>
    <i class="fas fa-phone"></i>
</a>

                      <a
    href="mailto:${contactList[i].emailAddress}"
    class="contact-action email"
    title="Email"
>
    <i class="fas fa-envelope"></i>
</a>

                        <button class="contact-action favorite" title="Favorite">
                            <i class="far fa-star"></i>
                        </button>

                        <button class="contact-action emergency" title="Emergency">
                            <i class="far fa-heart"></i>
                        </button>

                       <button
             class="contact-action"
             title="Edit"
             data-bs-toggle="modal"
            data-bs-target="#addContactModal"
         onclick="readyToUpdate(${i})"
>
    <i class="fas fa-edit"></i>
</button>

                        <button
                            onclick="deleteContact(${i})"
                            class="contact-action delete"
                            title="Delete"
                        >
                            <i class="fas fa-trash"></i>
                        </button>

                    </div>

                </div>

            </div>

        `;

    }

    rowData.innerHTML = box;

}
function clearForm(){
    fullNameInput.value = ""
     phoneNumberInput.value = ""
     emailAddressInput.value = ""
     addressInput.value = ""
     groupInput.value = ""
     notesInput.value = ""
favoriteInput.value = ""
  emergencyInput.value = ""
  selectedImage = "";
imageInput.value = ""
}

function deleteContact(index) {

    Swal.fire({

        title: "Are you sure?",

        text: "You won't be able to restore this contact!",

        icon: "warning",

        showCancelButton: true,

        confirmButtonText: "Yes, delete it!",

        cancelButtonText: "Cancel"

    }).then(function(result) {

        if (result.isConfirmed) {

            contactList.splice(index, 1);

            displayContact();

            localStorage.setItem(
                "contactData",
                JSON.stringify(contactList)
            );

            Swal.fire({
                title: "Deleted!",
                text: "Contact has been deleted.",
                icon: "success"
            });

        }

    });

}

var updatedContact = 0;
function readyToUpdate(index){
    updatedContact = index;
fullNameInput.value = contactList[index].name;
 phoneNumberInput.value = contactList[index].phoneNumber;
 emailAddressInput.value = contactList[index].emailAddress;
  addressInput.value = contactList[index].address;
  groupInput.value = contactList[index].group;
  notesInput.value = contactList[index].notes;
  favoriteInput.value = contactList[index].favorite;
  emergencyInput.value = contactList[index].emergency;
selectedImage = contactList[index].image || "";
  document.getElementById("saveContactBtn").classList.add("d-none");
  document.getElementById("updateContactBtn").classList.remove("d-none");
}


function updateContact(){
 if (validateContact() == false) {
        return;
    }
var contactObject = {
name: fullNameInput.value,
phoneNumber: phoneNumberInput.value,
emailAddress: emailAddressInput.value,
address: addressInput.value,
group: groupInput.value,
notes: notesInput.value,
favorite: favoriteInput.value,
emergency: emergencyInput.value,
image: selectedImage, 
};
   contactList.splice( updatedContact, 1 , contactObject)
   displayContact()
   clearForm()
   localStorage.setItem("contactData", JSON.stringify(contactList))
   document.getElementById("updateContactBtn").classList.add("d-none");
   document.getElementById("saveContactBtn").classList.remove("d-none");
Swal.fire({
    title: "Updated Successfully!",
    text: "Contact has been updated successfully.",
    icon: "success"
});
}

var searchInput = document.getElementById("searchInput");
function searchContact(){

var userText = searchInput.value;
 var box = ""
 
    for (var i = 0;  i< contactList.length; i++ )
    {
        if (contactList[i].name.toLowerCase().includes(userText.toLowerCase()) ||
        contactList[i].phoneNumber.toLowerCase().includes(userText.toLowerCase()) ||
                contactList[i].emailAddress.toLowerCase().includes(userText.toLowerCase()) 

        
        ){ 
            var contactPhoto = "";

if (contactList[i].image) {
    contactPhoto = `<img src="${contactList[i].image}" alt="Contact Photo">`;
} else {
    contactPhoto = `<i class="fas fa-user"></i>`;
}
box +=  `
    
   <div class="col-md-6">

                <div class="contact-card">

                    <div class="contact-header">

                       <div class="contact-avatar bg-danger">
    ${contactPhoto}
</div>

                        <div class="contact-info">
                            <h4>${contactList[i].name}</h4>
                        </div>

                    </div>

                    <div class="contact-details">

                        <div class="contact-detail phone">
                            <i class="fas fa-phone"></i>
                            <span>${contactList[i].phoneNumber}</span>
                        </div>

                        <div class="contact-detail email">
                            <i class="fas fa-envelope"></i>
                            <span>${contactList[i].emailAddress}</span>
                        </div>

                        <div class="contact-detail address">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${contactList[i].address}</span>
                        </div>

                    </div>

                    <div class="contact-tags">
                        <span class="tag other">
                            ${contactList[i].group}
                        </span>
                    </div>

                    <div class="contact-actions">

                      <a
    href="tel:${contactList[i].phoneNumber}"
    class="contact-action call"
    title="Call"
>
    <i class="fas fa-phone"></i>
</a>

                      <a
    href="mailto:${contactList[i].emailAddress}"
    class="contact-action email"
    title="Email"
>
    <i class="fas fa-envelope"></i>
</a>

                        <button class="contact-action favorite" title="Favorite">
                            <i class="far fa-star"></i>
                        </button>

                        <button class="contact-action emergency" title="Emergency">
                            <i class="far fa-heart"></i>
                        </button>

                       <button
             class="contact-action"
             title="Edit"
             data-bs-toggle="modal"
            data-bs-target="#addContactModal"
         onclick="readyToUpdate(${i})"
>
    <i class="fas fa-edit"></i>
</button>

                        <button
                            onclick="deleteContact(${i})"
                            class="contact-action delete"
                            title="Delete"
                        >
                            <i class="fas fa-trash"></i>
                        </button>

                    </div>

                </div>

            </div>

        `;

    }}
    document.getElementById("rowData").innerHTML= box;
}

