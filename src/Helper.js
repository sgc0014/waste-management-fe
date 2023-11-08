import { translate } from './helpers/common';

export const thresholdType = [
  { label: 'Full', value: 'FULL' },
  // { label: 'Empty', value: 'EMPTY' },
  { label: 'Must', value: 'MUST_COLLECTED' }
  // { label: 'Offline', value: 'OFFLINE' },
  // { label: 'Pickup', value: 'SINCE_LAST_PICKUP' }
];

export const pickUpRepeat = [
  { label: 'Day', value: 'DAY' },
  { label: 'Week', value: 'WEEK' },
  { label: 'Month', value: 'MONTH' }
];

export const getWorkplanType = {
  open: translate('Active'),
  active: translate('IN PROGRESS'),
  completed: translate('FINISHED'),
  INACTIVE: translate('IN ACTIVE')
};
export function CheckIsItAccessible(type, module) {
  var permi = localStorage.getItem('permissions');
  var permissions = JSON.parse(permi);
  permissions = permissions[module];
  // console.log(permissions['customer'])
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
  if (type === 'menu' && permissions?.view) {
    res = true;
  } else if (type === 'add' && permissions?.add) {
    res = true;
  } else if (type === 'change' && permissions?.change) {
    res = true;
  } else if (type === 'edit' && permissions?.change) {
    res = true;
  } else if (type === 'delete' && permissions?.delete) {
    res = true;
  } else if (type === 'view' && permissions?.view) {
    res = true;
  } else if (type === 'assignCustomer' && permissions?.view) {
    res = true;
  }
  return res;
}

var a = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen'
];
var b = [
  '',
  '',
  'Twenty',
  'Thirty',
  'Forty',
  'Fifty',
  'Sixty',
  'Seventy',
  'Eighty',
  'Ninety'
];

export function inWords(num) {
  if ((num = num.toString()).length > 9) return 'overflow';
  let n = ('000000000' + num)
    .substr(-9)
    .match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
  if (!n) return;
  var str = '';
  str +=
    n[1] != 0
      ? (a[Number(n[1])] || b[n[1][0]] + ' ' + a[n[1][1]]) + 'crore '
      : '';
  str +=
    n[2] != 0
      ? (a[Number(n[2])] || b[n[2][0]] + ' ' + a[n[2][1]]) + 'lakh '
      : '';
  str +=
    n[3] != 0
      ? (a[Number(n[3])] || b[n[3][0]] + ' ' + a[n[3][1]]) + 'thousand '
      : '';
  str +=
    n[4] != 0
      ? (a[Number(n[4])] || b[n[4][0]] + ' ' + a[n[4][1]]) + 'hundred '
      : '';
  console.log(
    'a[Number(n[5])])',
    a[Number(n[5])],
    ' b[n[5][0]]',
    b[n[5][0]],
    'a[n[5][1]]',
    a[n[5][1]]
  );
  str +=
    n[5] != 0
      ? (str != '' ? 'and ' : '') +
        ((a[Number(n[5])] && translate(a[Number(n[5])])) ||
        (b[n[5][0]] && translate(b[n[5][0]])) + ' ' + a[n[5][1]]
          ? translate(a[n[5][1]])
          : '') +
        ' ' +
        translate('only')
      : '';
  return str;
}

export function convertFileToBase64(file, callback) {
  var reader = new FileReader();
  reader.onload = function (event) {
    callback(event.target.result);
  };
  reader.readAsDataURL(file);
}

export const randomId = function (length = 6) {
  return Math.random()
    .toString(36)
    .substring(2, length + 2);
};

export const arraysAreEqual = (arr1, arr2) => {
  if (arr1.length !== arr2.length) {
    return false;
  }

  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }

  return true;
};

export function downloadFile(url) {
  fetch(url)
    .then((response) => response.blob())
    .then((blob) => {
      var a = document.createElement('a');
      var url = window.URL.createObjectURL(blob);
      a.href = url;
      document.body.appendChild(a);
      a.style.display = 'none';
      a.click();
      window.URL.revokeObjectURL(url);
    })
    .catch((error) => {
      console.error('Error downloading the file:', error);
    });
}
const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
export const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250
    }
  }
};
