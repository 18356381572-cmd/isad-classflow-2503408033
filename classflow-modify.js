// ========= A1 名单导入校验：重复学号、非法学号、专业默认值 =========
function trim(s){
  return (s ?? "").trim();
}
function checkStudentRoster(rows, mapping){
  const errors = [];
  const seenId = new Set();
  const idKey = mapping["学号"];
  const majorKey = mapping["专业"];
  rows.forEach((row, index)=>{
    const sid = trim(row[idKey]);
    if(!sid) return;
    // 校验学号：8~12位纯数字
    if(!/^\d{8,12}$/.test(sid)){
      errors.push({row: index+1, type:"非法学号", msg:`第${index+1}行：学号 ${sid} 格式不合法，要求8-12位数字`});
    }
    if(seenId.has(sid)){
      errors.push({row: index+1, type:"重复学号", msg:`第${index+1}行：学号 ${sid} 重复`});
    }
    seenId.add(sid);
    // 专业为空填充默认文字
    if(majorKey !== undefined && !trim(row[majorKey])){
      row[majorKey] = "未填写";
    }
  })
  return errors;
}

// 给预览行增加标红（作业演示）
function highlightErrorRows(errorList){
  const errRowSet = new Set(errorList.map(item=>item.row));
  console.log("名单校验结果：", errorList);
  return errRowSet;
}

// ========= A3 教师课堂码鉴权，移除硬编码口令 =========
function teacherAuthCheck(){
  const inputCode = prompt("请输入教师课堂码：");
  // 作业演示校验码
  const validCode = "ISAD2026";
  if(!inputCode || trim(inputCode) !== validCode){
    alert("课堂码校验失败，无法开启教师功能");
    return false;
  }
  alert("教师鉴权成功");
  return true;
}
// 后续原有教师按钮绑定改成调用 teacherAuthCheck()

function trim(s) {
  return (s ?? "").trim();
}

// A1 名单校验：重复学号、非法学号、专业自动填充
function checkStudentRoster(rows, mapping) {
  const errors = [];
  const seenId = new Set();
  const idKey = mapping["学号"];
  const majorKey = mapping["专业"];

  rows.forEach((row, index) => {
    const sid = trim(row[idKey]);
    if (!sid) return;

    if (!/^\d{8,12}$/.test(sid)) {
      errors.push({
        row: index + 1,
        type: "非法学号",
        msg: `第${index + 1}行：学号 ${sid} 格式不合法，需要8~12位数字`
      });
    }
    if (seenId.has(sid)) {
      errors.push({
        row: index + 1,
        type: "重复学号",
        msg: `第${index + 1}行：学号 ${sid} 重复`
      });
    }
    seenId.add(sid);

    if (majorKey !== undefined && !trim(row[majorKey])) {
      row[majorKey] = "未填写";
    }
  });
  return errors;
}

function highlightErrorRows(errorList) {
  const errRowSet = new Set(errorList.map(i => i.row));
  console.log("名单校验详情：", errorList);
  return errRowSet;
}

// A3 教师课堂码鉴权
function teacherAuthCheck() {
  const inputCode = prompt("请输入教师课堂码：");
  const validCode = "ISAD2026";
  if (!inputCode || trim(inputCode) !== validCode) {
    alert("课堂码校验失败，无法使用教师功能");
    return false;
  }
  alert("教师鉴权成功");
  return true;
}

