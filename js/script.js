const params = new URLSearchParams(
    window.location.search
);


const activity = params.get("activity");


if(activity){

    document.getElementById("activityTitle")
    .innerHTML =
    "ลงทะเบียน : " + activity;

}