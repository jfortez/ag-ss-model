import { ModuleRegistry, type GridOptions } from "ag-grid-community";
import { AllEnterpriseModule } from "ag-grid-enterprise";
import { AgGridReact } from "ag-grid-react";
import ServerSideDatasource from "./serverside";

const columnDefs = [
  { field: "athlete" },
  { field: "country", enableRowGroup: true, rowGroup: true, hide: true },
  { field: "sport", enableRowGroup: true, rowGroup: true, hide: true },
  { field: "year" },
  { field: "age" },
  { field: "gold", type: "valueColumn" },
  { field: "silver", type: "valueColumn" },
  { field: "bronze", type: "valueColumn" },
];

const gridOptions: GridOptions = {
  columnDefs,

  // use the server-side row model
  rowModelType: "serverSide",

  // fetch 100 rows per at a time
  cacheBlockSize: 200,

  // only keep 10 blocks of rows
  maxBlocksInCache: 10,

  sideBar: true,

  // enableColResize: true,
  // enableSorting: true,
  // enableFilter: true,

  columnTypes: {
    dimension: {
      enableRowGroup: true,
      enablePivot: true,
    },
    valueColumn: {
      width: 150,
      aggFunc: "sum",
      enableValue: true,
      cellClass: "number",
      allowedAggFuncs: ["avg", "sum", "min", "max"],
    },
  },
};

const datasource = new ServerSideDatasource(gridOptions);

// Register all Community and Enterprise features
ModuleRegistry.registerModules([AllEnterpriseModule]);

const App = () => {
  return (
    <div className="container">
      <AgGridReact
        {...gridOptions}
        className="100%"
        onGridReady={(gridOptions) => {
          gridOptions.api.setGridOption("serverSideDatasource", datasource);
        }}
      />
    </div>
  );
};

export default App;
