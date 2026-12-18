function trim(s) {
  return (s ?? "").trim();
}

// A1 名单导入校验：非法学号、重复学号、专业填充、统计行数
function checkStudentRoster(rows, mapping) {
  const errors = [];
  const seenId = new Set();
  let successCount = 0;
  let skipCount = 0;
  const idKey = mapping["学号"];
  const majorKey = mapping["专业"];

  rows.forEach((row, index) => {
    const sid = trim(row[idKey]);
    if (!sid) {
      skipCount++;
      return;
    }

    let isError = false;
    if (!/^\d{8,12}$/.test(sid)) {
      errors.push({
        row: index + 1,
        type: "非法学号",
        msg: `第${index + 1}行：学号 ${sid} 格式不合法，要求8~12位数字`
      });
      isError = true;
    }
    if (seenId.has(sid)) {
      errors.push({
        row: index + 1,
        type: "重复学号",
        msg: `第${index + 1}行：学号 ${sid} 重复`
      });
      isError = true;
    }
    seenId.add(sid);

    if (majorKey !== undefined && !trim(row[majorKey])) {
      row[majorKey] = "未填写";
    }

    if (isError) {
      skipCount++;
    } else {
      successCount++;
    }
  });

  return { errors, successCount, skipCount };
}

// 拿到错误行集合，给预览标红
function highlightErrorRows(errorList) {
  const errRowSet = new Set(errorList.map(i => i.row));
  console.log("名单校验详情：", errorList);
  return errRowSet;
}

// 导入完成弹窗提示统计结果
function showImportResult(success, skip) {
  alert(`导入汇总：成功 ${success} 行，跳过 ${skip} 行`);
}

// A3 教师鉴权 SHA256 哈希校验，无明文密码
const validCodeHash = "a5bce9a1871c6109e92371f1a3228040";
async function teacherAuthCheck() {
  const inputCode = prompt("请输入教师课堂码：");
  if (!inputCode) {
    alert("课堂码不能为空");
    return false;
  }
  const encoder = new TextEncoder();
  const data = encoder.encode(inputCode);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArr = Array.from(new Uint8Array(hashBuffer));
  const inputHash = hashArr.map(b => b.toString(16).padStart(2, "0")).join("");

  if (inputHash !== validCodeHash) {
    alert("课堂码校验失败，无法使用教师功能");
    return false;
  }
  alert("教师鉴权成功");
  return true;
}
