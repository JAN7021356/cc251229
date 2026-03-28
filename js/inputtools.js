sk = 'abcjklmnopqrstuvwxyzABCDEFGHIJKLMdefghiNOPQRSTUVWXYZ';
strMKs = '|l3jKwSlgE0g=|IAMLISHsImX=|t3HKeCh2LXI=|NRwgt3Prtnt=|llc3g0YULZc=|' +
	'|NZYUI0wql1b=|wHwFNRXndHt=|CAwXCSkPlCb=|JCl2g3Q5CSA=|QtPYdmJ0EHg=|' + 
	'|gCHywqJyCZB=|cZjmd0E2NPA=|LHHmdmPtEPh=|J3HcGHwJl00=|tCQKWLg0ES4=|' + 
	'|wlwct0p2llz=|lt1gN3lAeHc=|QZQVJHEPeqg=|dnEtLSJHJnI=|lSlcWZv1Nmh=|' +
	'|QClRJSl5wqB=|NHJneAvAdq4=|GmkKJZH6tnc=|LlHCwZlEtPX=|NXQFw2gnwZu=|' +
	'|eljLLSz1NAi=|EAFCtqPfNC0=|eqwENtFbdVX=|CtlVEZYAJ2B=|tCkieRE4c2c=|' +
	'|lSvJtAQKeLc=|t3InQ1vfCAB=|I1HytmQMeCt=|NsQAgtvawZA=|l2MlJtQJh1I=|' +
	'|JnwrwAEdNVc=|lVl1tnEiLZI=|NlErcmwQCZg=|cqJsNmHjECz=|g2EYcqMgJCz=|' +
	'|NSPmNSksNsA=|I25ZIAF6Q2B=|LS5CeZjBwAI=|ImlqeXYmE2g=|g1c3QZEAIPt=|' +
	'|QmQHNswXIqp=|GX5jJnEENRt=|dqMCdPlyg3t=|cCHSEPjmt2A=|CVlgQ3YfN3z=|' +
	'|eXQtlPkhI2p=|eHJ2wtY3LLh=|tmEYg2MQg3b=|tCQPl0YJlS4=|d3YiCCYVeqp=|' +
	'|GCPYQt5YeVc=|LqY0eHlFQq0=|J3k6ILHXJqA=|w2EEJswvg1A=|tPkdLqJtLtI=|' +
	'|dXlllAw4NXt=|JVwsElwFlng=|lSMKlSg1Qnc=|c2wXw2wWllg=|GRQXEHHvc0z=|' +
	'|gZlcQlkPLSX=|IS00LLHPQ3b=|LCkxLLwQJqb=|c3HlWlltc2t=|LmwQdPlQwPt=|' +
	'|lLQLEsvfLqb=|JLHfGlXneq0=|GHHEdSk1wsB=|dS5aIt1WLsI=|cnQUwCc0gti=|' +
	'|LqwiJlEaJVI=|elPaIPEyGth=|JlHvl0lycq4=|cql5lsEAQ3t=|EsQjIAMfl2c=|' +
	'|eRHKt0FtEZb=|QPJEesPBcnt=|QSvbeHQQtsb=|EXlCg2EyJRX=|IS5nlHQmwXi=|' +
	'|IZEBtC1HLSI=|LmHUlAvSQth=|gCkVeljmQPb=|LRwbNPP3ECt=|eSH3GtMxNLg=|' +
	'|LX5mClu3gCz=|gCt1wqEUdHg=|LmYjGZQglPX=|EX1dh3Emwqg=|JHJcE05bQ3g=|' +
	'|ISQsGq5UGCX=|dXJ2emwyg1u=|QlQgI0Yidqt=|dPHlJCJXeqh=|GqvYw3EaIZc=|' +
	'|cRwtIqQAeAp=|QmE1esc3w3I=|dPI1clJ1NAz=|CsE5lCQqNRX=|tnE4NHvclnc=|' +
	'|EZlAesJ4g1c=|EXJ5WlPVw1g=|EXYhGqEKLAg=|ePu1WZvXeXh=|NswmNZwccLt=|' +
	'|ESwtJPHEJCz=|EC1hlAi2dq0=|cXPqJAFQeZb=|cmJ4ttQYEAg=|l3HWcljQg3u=|' +
	'|esvVtPJUQXg=|t0MLw3YUwmz=|tSM4eAJaLtI=|cmv6LPPKdng=|tRwEcmEvg1z=|' +
	'|NLwjQsg2cXI=|LLw4EmPVgCh=|IqvVwAvULCt=|Lmldg2pnCPh=|LsEPEqJXtmc=|' ;

function toRnd(strOld) {
	strOld = btoa(strOld);
	var aryWord = strOld.split('');
	var aryKey1 = sk.split('');
	var aryKey2 = key.split('');
	var aryPass = [];
	if (aryKey1.length == aryKey2.length) {
		for (var i=0;i<aryKey1.length;i++) {
			aryPass.push([aryKey1[i],aryKey2[i]]);
		}
	}
	var strReturn = '';
	for (var i=0;i<aryWord.length;i++) {
		var strMach = '';
		for (var j=0;j<aryPass.length;j++) {
			strMach = aryWord[i] === aryPass[j][0] ? aryPass[j][1] : strMach;
		}
		strReturn = strMach === '' ? strReturn + aryWord[i] : strReturn + strMach;
	}
	return 	strReturn;
}

function toWord(strOld) {
	var aryWord = strOld.split('');
	var aryKey1 = key.split('');
	var aryKey2 = sk.split('');
	var aryPass = [];
	if (aryKey1.length == aryKey2.length) {
		for (var i=0;i<aryKey1.length;i++) {
			aryPass.push([aryKey1[i],aryKey2[i]]);
		}
	}
	var strReturn = '';
	for (var i=0;i<aryWord.length;i++) {
		var strMach = '';
		for (var j=0;j<aryKey1.length;j++) {
			strMach = aryWord[i] === aryPass[j][0] ? aryPass[j][1] : strMach;
		}
		strReturn = strMach === '' ? strReturn + aryWord[i] : strReturn + strMach;
	}
	strReturn = atob(strReturn);
	return strReturn;
}

function toolPass(strTemp,strID,strFrom) {
	var strPass = '';
	if (strFrom === 'load') strPass = localStorage.getItem('pp') ? localStorage.getItem('pp') : '';
	if (strFrom !== 'load' && strFrom !== 'MK') strPass = document.getElementById(strFrom).value;
	var strLocalRnd = '';
	var boPass = false;
	if (strPass !== '') boPass = toWord(strTemp) === strPass ? true : false;
	boPass = !! localStorage.getItem('MK') ? toolCheckMK(localStorage.getItem('MK')) : boPass;
	if (boPass) {
		if (strFrom !== 'load' && strFrom !== 'MK') localStorage.setItem('pp',toWord(strTemp));
		if (aryURL.length > 0) hyperlink01.innerHTML = toolGetHyperlink('aryURL');
		if (toolCheckMK(localStorage.getItem('MK'))) {
			if (mk1URL.length > 0) hyperlinkmk1.innerHTML = toolGetHyperlink('mk1URL');
			if (mk2URL.length > 0) hyperlinkmk2.innerHTML = toolGetHyperlink('mk2URL');
		}
		if (!!document.getElementById('boxCoverPW')) document.getElementById('boxCoverPW').style.display = 'none';
	}
	if (toWord(strTemp) !== strPass && strFrom !== 'load') {
		toolAlert('Alert','密碼不對哦！','好吧');
	}
}

function toolGetHyperlink(strTemp) {
	var aryTemp = [];
	if (strTemp === 'aryURL') aryTemp = aryURL;
	if (strTemp === 'mk1URL') aryTemp = mk1URL;
	if (strTemp === 'mk2URL') aryTemp = mk2URL;
	var strReturn = '';
	for (var i=0;i<aryTemp.length;i++) {
		if (strReturn !== '') strReturn = strReturn +'\u3001';
		if (aryTemp[i][1] !== '') {
			var strURL = toWord(aryTemp[i][1]);
			strReturn = strReturn + atob('PGEgcmVsPSJub2ZvbGxvdyBub3JlZmVycmVyIG5vb3BlbmVyIiBocmVmPSI=') + strURL + atob('Ij4=') + aryTemp[i][0] + atob('PC9hPg==');
		}
		if (aryTemp[i][1] === '') strReturn = strReturn + aryTemp[i][0];
	}
	return strReturn;
}

function toolAlert(strYes,strAlert,strButt) {
	if (strYes === 'Alert' || strYes === 'Help') {
		document.getElementById('GroupAlert').style.display = '';
		boxAlert.innerHTML = strAlert;
		btnAlert.innerHTML = strButt;
	}
	if (strYes === 'Yes') {
		document.getElementById('GroupAlert').style.display = 'none';
		if (!! document.getElementById('btnNextPage')) document.getElementById('btnNextPage').style.opacity = 0.0;
		if (!! document.getElementById('btnPrevPage')) document.getElementById('btnPrevPage').style.opacity = 0.0;
	}
	if (strYes === 'Help') {
		document.getElementById('btnNextPage').style.opacity = 0.6;
		document.getElementById('btnPrevPage').style.opacity = 0.6;
	}
}

function toolSelPages() {
	var select01 = document.getElementById('selPage');
	select01.options.length = 0;
	for(j = 1; j<=intPages; j++) {
		var strSelectItem = '第' + j + '頁';
		select01.options.add(new Option(strSelectItem, j));
	}
}

function toolMK() {
	var url = location.href;
	var goUrl = 'https://lieblos0091356.neocities.org/main';
	goUrl = url.indexOf('blogspot',0) !== -1 ? 'https://lieblos0091356.blogspot.com/p/000000.html' : goUrl;
	if(url.indexOf('?') !== -1) {
	var MKWord = "";
	var ary = url.split('?')[1].split('&');
	for(i=0;i<=ary.length-1;i++) {
		if(ary[i].split('=')[0] == 'MK')
			MKWord = ary[i].split('=')[1];
	}
	MKRnd = '|' + toRnd(MKWord) + '|';
	if (strMKs.indexOf(MKRnd,0) !== 0-1) {
	  localStorage.setItem('MK',MKWord);
	  if (url !== goUrl) window.location.assign(goUrl);
	}
	}
}

function toolMainMK() {
	var boMainPass = false;
	if (!! localStorage.getItem('MK')) boMainPass = toolCheckMK(localStorage.getItem('MK'));
	if (boMainPass) document.getElementById('MainVisable').style.display = '';
}

function toolCheckMK(strCheckMK) {
  var returnMK = false;
  var strMKRnd = toolMKRnd(strCheckMK);
  strMKRnd = '|' + strMKRnd + '|';
  if (strMKs.indexOf(strMKRnd,0) !== 0-1) {
    returnMK = true;
  }
  return returnMK;
}

function toolViewMK() {
	var boPassMK = false;
	if (!! localStorage.getItem('MK')) boPassMK = toolCheckMK(localStorage.getItem('MK'));
	console.log(boPassMK);
	console.log(localStorage.getItem('MK'));
	if (boPassMK) document.getElementById('MainVisible').style.display = '';
}

function toolMKRnd(strOld) {
	strOld = btoa(strOld);
	var aryWord = strOld.split('');
	var aryKey1 = sk.split('');
	var aryKey2 = 'NGIRXHqmBYKfpMxOiFrnujTVAPSsbkUyhweozvaEWDgQdLtlCZcJ'.split('');
	var aryPass = [];
	if (aryKey1.length == aryKey2.length) {
		for (var i=0;i<aryKey1.length;i++) {
			aryPass.push([aryKey1[i],aryKey2[i]]);
		}
	}
	var strMKReturn = '';
	for (var i=0;i<aryWord.length;i++) {
		var strMach = '';
		for (var j=0;j<aryPass.length;j++) {
			strMach = aryWord[i] === aryPass[j][0] ? aryPass[j][1] : strMach;
		}
		strMKReturn = strMach === '' ? strMKReturn + aryWord[i] : strMKReturn + strMach;
	}
	return 	strMKReturn;
}