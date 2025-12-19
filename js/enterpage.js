function toolHP(numArys) {
	var strBoxinner = '';
	var strThisLine = '';
	if(numArys >= 1) {
		strBoxinner = '';
		for(i=0;i<aryHP01.length;i++) {
			strThisLine = toolThisTitle(aryHP01[i][0],aryHP01[i][1],aryHP01[i][2],aryHP01[i][3],aryHP01[i][4],aryHP01[i][5],);
			strBoxinner = strBoxinner + strThisLine + '\n';
		}
		boxHP01.innerHTML = strBoxinner;
	}
	if(numArys >= 2) {
		strBoxinner = '';
		for(i=0;i<aryHP02.length;i++) {
			strThisLine = toolThisTitle(aryHP02[i][0],aryHP02[i][1],aryHP02[i][2],aryHP02[i][3],aryHP02[i][4],aryHP02[i][5],);
			strBoxinner = strBoxinner + strThisLine + '\n';
		}
		boxHP02.innerHTML = strBoxinner;
	}
	if(numArys >= 3) {
		strBoxinner = '';
		for(i=0;i<aryHP03.length;i++) {
			strThisLine = toolThisTitle(aryHP03[i][0],aryHP03[i][1],aryHP03[i][2],aryHP03[i][3],aryHP03[i][4],aryHP03[i][5],);
			strBoxinner = strBoxinner + strThisLine + '\n';
		}
		boxHP03.innerHTML = strBoxinner;
	}
	if(numArys >= 4) {
		strBoxinner = '';
		for(i=0;i<aryHP04.length;i++) {
			strThisLine = toolThisTitle(aryHP04[i][0],aryHP04[i][1],aryHP04[i][2],aryHP04[i][3],aryHP04[i][4],aryHP04[i][5],);
			strBoxinner = strBoxinner + strThisLine + '\n';
		}
		boxHP04.innerHTML = strBoxinner;
	}
	if(numArys >= 5) {
		strBoxinner = '';
		for(i=0;i<aryHP05.length;i++) {
			strThisLine = toolThisTitle(aryHP05[i][0],aryHP05[i][1],aryHP05[i][2],aryHP05[i][3],aryHP05[i][4],aryHP05[i][5],);
			strBoxinner = strBoxinner + strThisLine + '\n';
		}
		boxHP05.innerHTML = strBoxinner;
	}
	if(numArys >= 6) {
		strBoxinner = '';
		for(i=0;i<aryHP06.length;i++) {
			strThisLine = toolThisTitle(aryHP06[i][0],aryHP06[i][1],aryHP06[i][2],aryHP06[i][3],aryHP06[i][4],aryHP06[i][5],);
			strBoxinner = strBoxinner + strThisLine + '\n';
		}
		boxHP06.innerHTML = strBoxinner;
	}
	if(numArys >= 7) {
		strBoxinner = '';
		for(i=0;i<aryHP07.length;i++) {
			strThisLine = toolThisTitle(aryHP07[i][0],aryHP07[i][1],aryHP07[i][2],aryHP07[i][3],aryHP07[i][4],aryHP07[i][5],);
			strBoxinner = strBoxinner + strThisLine + '\n';
		}
		boxHP07.innerHTML = strBoxinner;
	}
	if(numArys >= 8) {
		strBoxinner = '';
		for(i=0;i<aryHP08.length;i++) {
			strThisLine = toolThisTitle(aryHP08[i][0],aryHP08[i][1],aryHP08[i][2],aryHP08[i][3],aryHP08[i][4],aryHP08[i][5],);
			strBoxinner = strBoxinner + strThisLine + '\n';
		}
		boxHP08.innerHTML = strBoxinner;
	}
}

function toolThisTitle(strAuthor,strTitle,strTitle_ch,strURL,strCover,strPublish_Date) {
	
  // <div class="zi_box_1" style="width:auto;height:auto;margin:4px;">
      // <span class="zi_box_2">((Author))</span><br>
      // <div class="box-2">
          // ((Title))<br>((Title_ch))<br>
          // <a rel="nofollow noreferrer noopener" target="_blank" rel="mid_name" href="((URL))"><img src="((Cover))" style="width:var(--image-width);" loading="lazy"></a><br>
          // ((Publish_Date))<br>
      // </div>
  // </div>
	var strReturn = `<div class="zi_box_1" style="width:auto;height:auto;margin:4px;">
	<span class="zi_box_2">${strAuthor}</span><br>
	<div class="box-2">
	${strTitle}`;
	if (strTitle_ch !== '') strReturn += `<br>${strTitle_ch}`;
	strReturn += `<br>
	<a rel="nofollow noreferrer noopener" target="_blank" rel="mid_name" href="${strURL}"><img src="${strCover}" style="width:var(--image-width);" loading="lazy"></a><br>
	${strPublish_Date}<br>
	</div>
	</div>
	`;
	return strReturn;
}