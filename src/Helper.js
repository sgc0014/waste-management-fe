export function CheckIsItAccessible(type, module) {
  var permi = localStorage.getItem("permissions");
  var permissions = JSON.parse(permi);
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
  }
  return res;
}
