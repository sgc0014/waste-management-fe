export function CheckIsItAccessible(type, module) {
  var permi = localStorage.getItem("permissions");
  var permissions = JSON.parse(permi);
  // var role = localStorage.getItem("role");
  var res = false;
  // if (role === "admin") {
  //   res = true;
  // }
  // else if (role === "serviceProvider") {
  //   if (type === 'edit' && module === 'role') {
  //     res = false;
  //   }
  //   res = true;
  // }
  // else {
  //   if (type === "menu" && permissions?.[module]) {
  if (type === "menu" && permissions?.[module]?.view) {
    res = true;
  } else if (type === "add" && permissions?.[module]?.add) {
    res = true;
  } else if (type === "change" && permissions?.[module]?.change) {
    res = true;
  } else if (type === "edit" && permissions?.[module]?.change) {
    res = true;
  } else if (type === "delete" && permissions?.[module]?.delete) {
    res = true;
  } else if (type === "view" && permissions?.[module]?.view) {
    res = true;
  } else if (
    type === "assignCustomer" &&
    permissions?.[module]?.view
    // (role === "admin" || role === "serviceProvider" || role === "serviceProviderAdmin" || role === "serviceProviderAdminUser")
  ) {
    res = true;
  }
  // }
  return res;
}

var a = [
  "",
  "One ",
  "Two ",
  "Three ",
  "Four ",
  "Five ",
  "Six ",
  "Seven ",
  "Eight ",
  "Nine ",
  "Ten ",
  "Eleven ",
  "Twelve ",
  "thirteen ",
  "fourteen ",
  "fifteen ",
  "sixteen ",
  "seventeen ",
  "eighteen ",
  "nineteen ",
];
var b = [
  "",
  "",
  "twenty",
  "thirty",
  "forty",
  "fifty",
  "sixty",
  "seventy",
  "eighty",
  "ninety",
];

export function inWords(num) {
  if ((num = num.toString()).length > 9) return "overflow";
  let n = ("000000000" + num)
    .substr(-9)
    .match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
  if (!n) return;
  var str = "";
  str +=
    n[1] != 0
      ? (a[Number(n[1])] || b[n[1][0]] + " " + a[n[1][1]]) + "crore "
      : "";
  str +=
    n[2] != 0
      ? (a[Number(n[2])] || b[n[2][0]] + " " + a[n[2][1]]) + "lakh "
      : "";
  str +=
    n[3] != 0
      ? (a[Number(n[3])] || b[n[3][0]] + " " + a[n[3][1]]) + "thousand "
      : "";
  str +=
    n[4] != 0
      ? (a[Number(n[4])] || b[n[4][0]] + " " + a[n[4][1]]) + "hundred "
      : "";
  str +=
    n[5] != 0
      ? (str != "" ? "and " : "") +
        (a[Number(n[5])] || b[n[5][0]] + " " + a[n[5][1]]) +
        "only "
      : "";
  return str;
}
