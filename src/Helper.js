export function CheckIsItAccessible(type, module) {
  var permi = localStorage.getItem("permissions");
  var permissions = JSON.parse(permi);
  var role = localStorage.getItem("role");
  console.log("permissions value ==> ", permissions);
  var res = false;
  if (type == "menu" && permissions?.[module]) {
    res = true;
  } else if (type == "add" && permissions?.[module]?.add) {
    res = true;
  } else if (type == "edit" && permissions?.[module]?.edit) {
    res = true;
  } else if (type == "delete" && permissions?.[module]?.delete) {
    res = true;
  } else if (type == "view" && permissions?.[module]?.view) {
    res = true;
  } else if (
    type == "assignCustomer" &&
    (role == "admin" || role == "serviceProvider")
  ) {
    res = true;
  }
  return res;
}
