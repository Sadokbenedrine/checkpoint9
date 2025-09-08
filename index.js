function Inverser(ch) {
  ch1 = "";
  for (var i = 0; i <= ch.length - 1; i++) {
    ch1 = ch[i] + ch1;
  }

  return ch1;
}
function Compter(ch) {
  return ch.length;
}
function majus(ch) {
  var ch1 = "";
  ch1 = ch[0].toLocaleUpperCase();
  var i = 1;
  while (ch1.length < ch.length) {
    if (ch[i] == " ") {
      ch1 = ch1 + ch[i] + ch[i + 1].toLocaleUpperCase();
      i = i + 2;
    } else {
      ch1 = ch1 + ch[i];
      i = i + 1;
    }
  }
  return ch1;
}
function maxmin(t) {
  var a = t[0];
  var b = t[0];
  for (var i = 0; i < t.length; i++) {
    if (t[i] > a) {
      a = t[i];
    }
    if (t[i] < b) {
      b = t[i];
    }
  }
  var c = [b, a];
  return c;
}
function som(t) {
  var a = 0;
  for (var i = 0; i < t.length; i++) {
    a = a + t[i];
  }
  return a;
}
function Filtrer(t) {
  var t1 = [];
  var t2 = [];
  var t3 = [];
  var j = 0;
  var k = 0;
  var y = 0;
  for (var i = 0; i < t.length; i++) {
    if (typeof t[i] == "string") {
      t1[j] = t[i];
      j = j + 1;
    } else if (typeof t[i] == "number") {
      t2[k] = t[i];
      k = k + 1;
    } else {
      t3[y] = t[i];
      y + y + 1;
    }
  }
  var resu = {
    number: t2,
    string: t1,
    symbol: t3,
  };

  return resu;
}
function Factorielle(a) {
  var c = 1;
  for (var i = a; i > 0; i--) {
    c = c * i;
  }
  return c;
}
function premiers(a) {
  var b = 0;
  for (var i = 1; i <= a; i++) {
    if (a % i == 0) {
      b = b + 1;
    }
  }
  return b == 2;
}
