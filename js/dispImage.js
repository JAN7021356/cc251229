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
        // ----------------
        img01.className = 'comic-active-img'; 
        // ----------------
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

function toolZoom() {
    const isLandscape = window.innerWidth > window.innerHeight;

    const magWidth = isLandscape ? (window.innerHeight * 0.4) : (window.innerWidth * 0.5);
    const magHeight = isLandscape ? (window.innerHeight * 0.4) : (window.innerHeight * 0.36);

    let magnifier = document.getElementById('myMagnifier');
    if (!magnifier) {
        magnifier = document.createElement('div');
        magnifier.id = 'myMagnifier';
        magnifier.style.position = 'fixed';
        magnifier.style.border = '3px solid white';
        magnifier.style.borderRadius = '8px';
        magnifier.style.boxShadow = '0 0 15px rgba(0,0,0,0.5)';
        magnifier.style.zIndex = '9999';
        magnifier.style.pointerEvents = 'none';
        magnifier.style.overflow = 'hidden';
        magnifier.style.display = 'none';
        magnifier.style.backgroundRepeat = 'no-repeat';
        document.body.appendChild(magnifier);
    }

    const moveHandler = (e) => {
        const elementsUnderPointer = document.elementsFromPoint(e.clientX, e.clientY);
        const targetImage = elementsUnderPointer.find(el => el.classList.contains('comic-active-img'));

        if (!targetImage) {
            magnifier.style.display = 'none';
            return;
        }

        magnifier.style.display = 'block';
        magnifier.style.width = `${magWidth}px`;
        magnifier.style.height = `${magHeight}px`;

        let left = e.clientX - magWidth / 2;
        let top = e.clientY - magHeight - 50;

        if (left < 0) left = 0;
        if (top < 0) top = 0;
        if (left + magWidth > window.innerWidth) left = window.innerWidth - magWidth;
        if (top + magHeight > window.innerHeight) top = window.innerHeight - magHeight;

        magnifier.style.left = `${left}px`;
        magnifier.style.top = `${top}px`;

        const scale = 3;
        const rect = targetImage.getBoundingClientRect();
        
        magnifier.style.backgroundImage = `url(${targetImage.src})`;
        magnifier.style.backgroundSize = `${rect.width * scale}px ${rect.height * scale}px`;
        
        const relX = (e.clientX - rect.left) / rect.width;
        const relY = (e.clientY - rect.top) / rect.height;
        
        magnifier.style.backgroundPosition = `-${relX * rect.width * scale - magWidth / 2}px -${relY * rect.height * scale - magHeight / 2}px`;
    };

    const endHandler = () => {
        magnifier.style.display = 'none';
        document.removeEventListener('pointermove', moveHandler);
        document.removeEventListener('pointerup', endHandler);
        document.removeEventListener('pointerleave', endHandler);
    };

    magnifier.style.display = 'block';
    document.addEventListener('pointermove', moveHandler);
    document.addEventListener('pointerup', endHandler);
    document.addEventListener('pointerleave', endHandler);
}

function initComicControls() {
    const nextBtn = document.getElementById('btnNextPageNew');
    const prevBtn = document.getElementById('btnPrevPageNew');

    attachPointerEvents(nextBtn, 'next');
    attachPointerEvents(prevBtn, 'prev');
}

function attachPointerEvents(el, type) {
    let startX, startY, startTime;
    let longPressTimer;
    const threshold = 50; 
    const longPressDuration = 600;

    el.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;

        el.setPointerCapture(e.pointerId);

        startX = e.clientX;
        startY = e.clientY;
        startTime = Date.now();

        longPressTimer = setTimeout(() => {
            if (selServer.value === 'ImageMap3') {
                toolZoom();
            }
        }, longPressDuration);
    });

    const handleEnd = (e) => {
        clearTimeout(longPressTimer);
        if (el.hasPointerCapture(e.pointerId)) {
            el.releasePointerCapture(e.pointerId);
        }
    };

    el.addEventListener('pointerup', (e) => {
        handleEnd(e);

        let endX = e.clientX;
        let endY = e.clientY;
        let deltaX = endX - startX;
        let deltaY = endY - startY;
        let timeDiff = Date.now() - startTime;

        if (Math.abs(deltaX) > threshold && Math.abs(deltaX) > Math.abs(deltaY)) {
            if (deltaX > 0) { // 左到右
                type === 'next' ? toolNextPage(intPageNo) : toolPrevPage(intPageNo); 
            } else { // 右到左
                type === 'next' ? toolPrevPage(intPageNo) : toolNextPage(intPageNo);
            }
        } 
        else if (Math.abs(deltaX) < 10 && Math.abs(deltaY) < 10 && timeDiff < 300) {
            if (type === 'next') toolNextPage(intPageNo);
            else toolPrevPage(intPageNo);
        }
    });

    el.addEventListener('contextmenu', (e) => e.preventDefault());
}

window.addEventListener('DOMContentLoaded', initComicControls);