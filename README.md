# DMS-Payment-Configuration-Portal



## Pre-requisite

1. If terminal configuration will be moved as separate project then it should have same theme in which it has been built.
2. It will not work on some other UI react theme .

## Getting Started

1. Terminal Configuration components can be found in terminalconfigcomponents folder.
2. You can copy the exact folder and place it into some other project as it is.
3. Routes can be piked up from routes.js file. Below are the routes details :- 

   **{
   type: "single",
   name: "Group Config",
   key: "group-config",
   icon: <Icon fontSize="small">rule</Icon>,
   route: "/group-config",
   component: <GroupConfig />,
   doShowInSidebar: true,
   module: "Group Config",
   subModule: "Browse",
   },
   {
   type: "single",
   name: "Device Config",
   key: "device-config",
   icon: <Icon fontSize="small">rule</Icon>,
   route: "/device-config",
   component: <Deviceconfig />,
   doShowInSidebar: true,
   module: "Device Config",
   subModule: "Browse",
   },
   {
   type: "single",
   name: "Device Config",
   key: "device-config",
   icon: <Icon fontSize="small">rule</Icon>,
   route: "/device-config/:groupId",
   component: <Deviceconfig />,
   doShowInSidebar: false,
   module: "Device Config",
   subModule: "Browse",
   },
   {
   type: "single",
   name: "Parameters Template",
   key: "control-config",
   icon: <Icon fontSize="small">rule</Icon>,
   route: "/control-config",
   component: <Parameterconfig />,
   doShowInSidebar: true,
   module: "Control Config",
   subModule: "Browse",
   },
   {
   type: "single",
   name: "Parameters",
   key: "control-config-view",
   icon: <Icon fontSize="small">rule</Icon>,
   route: "/control-config-view",
   component: <AllControlConfig />,
   doShowInSidebar: false,
   module: "Control Config View",
   subModule: "Browse",
   },**

4. To change the Config Api url , look for **REACT_APP_CONFIG_APP_BASE_URL** in  **.env** file .
5. Right now api call is not including any jwt token configuration. For that further changes to be needed.
6. Api component can be found under  **terminalconfigcomponents/utils/configapi.js**
7. Endpoints are maintained under **terminalconfigcomponents/utils/endpoints.js**
