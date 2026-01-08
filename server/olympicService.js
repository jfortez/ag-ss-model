import mysql from "mysql";

const connection = mysql.createConnection({
  host: "localhost",
  user: "olympic_user",
  password: "userpassword",
  database: "olympic",
});

// // VALIDATE CONNECTION
// connection.connect(function (err) {
//   if (err) {
//     console.error("error connecting: " + err.stack);
//     return;
//   }
//   console.log("connected as id " + connection.threadId);
// });
// // VALIDATA 1+1
// connection.query("SELECT 1 + 1 AS solution", function (error, results, fields) {
//   if (error) throw error;
//   console.log("The solution is: ", results[0].solution);
// });
// // SHOW TABLE olympic_winners
// connection.query("SHOW TABLES", function (error, results, fields) {
//   if (error) throw error;
//   console.log("Tables in olympic database: ", results);
// });
// // SHOW ROW COUNT FROM olympic_winners
// connection.query(
//   "SELECT COUNT(*) AS num_rows FROM olympic_winners",
//   function (error, results, fields) {
//     if (error) throw error;
//     console.log("Number of rows in olympic_winners: ", results[0].num_rows);
//   }
// );

export function fetchRows(args, resultCallback) {
  connection.query(buildSql(args), resultCallback);
}

const buildSql = (args) => {
  console.log(args);

  let SQL = select(args) + from() + where(args) + groupBy(args) + orderBy(args) + limit(args);

  console.log(`\n ${SQL} \n`);

  return SQL;
};

const select = (args) => {
  if (args.rowGroups.length > 0) {
    let groupsToUse = args.rowGroups.slice(args.groupKeys.length, args.groupKeys.length + 1);
    if (groupsToUse.length > 0) {
      return (
        "SELECT " +
        groupsToUse.map((group) => group.field).join(", ") +
        ", sum(gold) as gold, sum(silver) as silver, sum(bronze) as bronze "
      );
    }
  }
  return "SELECT *";
};

const from = () => " FROM olympic.olympic_winners";

const where = (args) => {
  let rowGroups = args.rowGroups;
  let groupKeys = args.groupKeys;
  let whereClause = "";
  if (groupKeys) {
    for (let i = 0; i < groupKeys.length; i++) {
      whereClause += i === 0 ? " WHERE " : " AND ";
      whereClause += `${rowGroups[i].field} = '${groupKeys[i]}'`;
    }
  }
  return whereClause;
};

const groupBy = (args) => {
  let groupBy = "";
  if (args.rowGroups.length > 0) {
    let groupsToUse = args.rowGroups.slice(args.groupKeys.length, args.groupKeys.length + 1);
    if (groupsToUse.length > 0) {
      groupBy += " GROUP BY " + groupsToUse.map((group) => group.field).join(", ");
    }
  }
  return groupBy;
};

const orderBy = (args) => {
  if (args.sorting && args.sorting.length > 0) {
    return " ORDER BY " + args.sorting.map((s) => `${s.colId} ${s.sort}`).join(", ");
  }
  return "";
};

const limit = (args) => {
  if (args.endRow) {
    let pageSize = args.endRow - args.startRow;
    return ` LIMIT ${args.startRow}, ${pageSize + 1}`;
  }
  return "";
};
