var connToken = "90935288|-31949238535164867|90958150";
var baseUrl = "http://api.login2explore.com:5577";
var dbName = "SCHOOL-DB";
var relName = "STUDENT-TABLE";

// 👉 CREATE JSON
function createJSON() {
    return JSON.stringify({
        Roll_No: document.getElementById("rollNo").value,
        Full_Name: document.getElementById("fullName").value,
        Class: document.getElementById("class").value,
        Birth_Date: document.getElementById("birthDate").value,
        Address: document.getElementById("address").value,
        Enrollment_Date: document.getElementById("enrollDate").value
    });
}

// 👉 SAVE DATA
function saveData() {

    var jsonStr = createJSON();

    var putReq = createPUTRequest(connToken, jsonStr, dbName, relName);

    jQuery.ajaxSetup({async: false});

    var result = executeCommandAtGivenBaseUrl(
        putReq,
        "http://api.login2explore.com:5577",
        "/api/iml"
    );

    alert("Data Saved Successfully!");
    resetForm();
}

// 👉 GET DATA
function getData() {

    var roll = document.getElementById("rollNo").value;

    var getReq = createGET_BY_KEYRequest(
        connToken,
        dbName,
        relName,
        JSON.stringify({Roll_No: roll})
    );

    jQuery.ajaxSetup({async: false});

    var result = executeCommandAtGivenBaseUrl(
        getReq,
        "http://api.login2explore.com:5577",
        "/api/irl"
    );

    result = JSON.parse(result);

    if (result.status === 200) {
        var data = result.data.record;

        document.getElementById("fullName").value = data.Full_Name;
        document.getElementById("class").value = data.Class;
        document.getElementById("birthDate").value = data.Birth_Date;
        document.getElementById("address").value = data.Address;
        document.getElementById("enrollDate").value = data.Enrollment_Date;

        alert("Record Found → Update");

    } else {
        alert("New Record → Save");
    }
}

// 👉 UPDATE DATA
function updateData() {

    var jsonStr = createJSON();

    var updateReq = createUPDATERecordRequest(
        connToken,
        jsonStr,
        dbName,
        relName
    );

    jQuery.ajaxSetup({async: false});

    var result = executeCommandAtGivenBaseUrl(
        updateReq,
        "http://api.login2explore.com:5577",
        "/api/iml"
    );

    alert("Data Updated Successfully!");
    resetForm();
}

// 👉 RESET
function resetForm() {
    document.getElementById("studentForm").reset();
}
function validateForm() {

    if (document.getElementById("rollNo").value === "") {
        alert("Roll No is required");
        return false;
    }

    if (document.getElementById("fullName").value === "") {
        alert("Full Name is required");
        return false;
    }

    if (document.getElementById("class").value === "") {
        alert("Class is required");
        return false;
    }

    if (document.getElementById("birthDate").value === "") {
        alert("Birth Date is required");
        return false;
    }

    if (document.getElementById("address").value === "") {
        alert("Address is required");
        return false;
    }

    if (document.getElementById("enrollDate").value === "") {
        alert("Enrollment Date is required");
        return false;
    }

    return true;
}