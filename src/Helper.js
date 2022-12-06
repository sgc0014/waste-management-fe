export function CheckIsItAccessible(type, module) {
  var permi = localStorage.getItem("permissions");
  var permissions = JSON.parse(permi);
  var role = localStorage.getItem("role");
  var res = false;
  if (role === "admin") {
    res = true;
  }
  else if (role === "serviceProvider") {
    if (type === 'edit' && module === 'role') {
      res = false;
    }
    res = true;
  }
  else {
    //   if (type === "menu" && permissions?.[module]) {
    if (type === "menu" && permissions?.[module]?.view) {
      res = true;
    } else if (type === "add" && permissions?.[module]?.add) {
      res = true;
    } else if (type === "edit" && permissions?.[module]?.edit) {
      res = true;
    } else if (type === "delete" && permissions?.[module]?.delete) {
      res = true;
    } else if (type === "view" && permissions?.[module]?.view) {
      res = true;
    } else if (
      type === "assignCustomer" &&
      (role === "admin" || role === "serviceProvider" || role === "serviceProviderAdmin" || role === "serviceProviderAdminUser")
    ) {
      res = true;
    }
  }
  return res;
}
