function toolDisp(strPageNo) {
	var strTemp = 'Img' + strPageNo;
	displayImages('boxImgNow',strTemp);
	strTemp = 'Img' + (strPageNo + 1);
	displayImages('boxImgNext',strTemp);
	selPage.value = intPageNo;
}

function SwitchPage() {
	intPageNo = Number(selPage.value);
	toolDisp(intPageNo);
}

function toolVpass(strTemp,strID1,strID2) {
	var strLocalRnd = '';
	if (localStorage.getItem('MK')) strLocalRnd = '|' + toolMKRnd(localStorage.getItem('MK')) + '|';
	if (strLocalRnd !== '||' && strLocalRnd !== '') {
	  if (strMKs.indexOf(strLocalRnd,0) !== 0-1) {
  		document.getElementById(strID1).style.display = '';
  		document.getElementById(strID2).style.display = 'none';
  		toolDisp(intPageNo);
	    }
  	}
	if (strTemp !== '') {
		if (localStorage.getItem('pp') === toWord(strTemp)) {
			document.getElementById(strID1).style.display = '';
			document.getElementById(strID2).style.display = 'none';
			toolDisp(intPageNo);
		}
	}
}

function SwitchServer(strID) {
	localStorage.setItem('pixServer', selServer.value);
	toolDisp(intPageNo);
}

function toolNextPage(intP) {
	if (intP === intPages) {
		if (NextPage !== '') window.location.assign(toWord(NextPage));
		if (NextPage === '') toolAlert('Alert','已經是最後一頁了哦！','我知道了');
	}
	if (intP < intPages) {
		intPageNo = intP + 1
		toolDisp(intPageNo);
	}
}

function toolPrevPage(intP) {
	if (intP <= 1) {
		if (PrevPage !== '') window.location.assign(toWord(PrevPage));
		if (PrevPage === '') toolAlert('Alert','現在是第一頁哦！','我知道了');
	}
	if (intP > 1) {
		intPageNo = intP - 1
		toolDisp(intPageNo);
	}
}

function displayImages(strID,strTemp) {
	var strImageMap = '';
	if (selServer.value === 'ImageMap1') strImageMap = ImageMap1[strTemp] || '';
	if (selServer.value === 'ImageMap2') strImageMap = ImageMap2[strTemp] || '';
	if (selServer.value === 'ImageMap3') strImageMap = ImageMap3[strTemp] || '';
	document.getElementById(strID).innerHTML = '';
	var intImgHeight = 0;
	for (var i=0;i<strImageMap.length;i++) {
		var img01 = document.createElement('img');
		var strReturn = toWord(strImageMap[i]);
		if (strReturn !== '') {
			img01.src = strReturn;
			img01.style.width = Math.floor(98 / strImageMap.length) + '%';
			document.getElementById(strID).appendChild(img01);
			intImgHeight = img01.clientHeight;
		}
	}
	document.documentElement.style.setProperty('--comic-image-width', intImgHeight.toString() + 'px');
}

function setHeight(PC,Mobile,strboxID,strimgID,strButton) {
	var intWidth = window.innerWidth;
	var intHeight = window.innerHeight;
	if (intWidth > intHeight) {
		document.documentElement.style.setProperty('--fontsize-body', '15px');
		document.documentElement.style.setProperty('--mainpage-width', '170px');
		document.documentElement.style.setProperty('--image-height', 'calc(70vh - 2em)');
		//document.documentElement.style.setProperty('--cover-box-height', 'calc(70vh + 12em)');
		document.documentElement.style.setProperty('--cover-box-width','calc(70vh - 2em - 30px)');
	}
	if (intHeight > intWidth) {
		var intImgWidth = intWidth * Number(Mobile);
		document.documentElement.style.setProperty('--fontsize-body', '4vw');
		document.documentElement.style.setProperty('--mainpage-width', '440px');
		document.documentElement.style.setProperty('--image-height', 'calc(70vh - 7em)');
		document.documentElement.style.setProperty('--cover-box-height', 'calc(70vh - 3em)');
		document.documentElement.style.setProperty('--cover-box-width','auto');
	}
	if (document.getElementById('selServer')) {
		if (localStorage.getItem('pixServer')) {
			selServer.value = localStorage.getItem('pixServer');
			toolDisp(intPageNo);
		}
	}
}
