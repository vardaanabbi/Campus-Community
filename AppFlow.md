Whole app is dividedinto frontend and backend . 
Here is how thw whole flow goes like : in fronted we have app of 2 components google signup and auth callback component wrapped around a context provider . 
gooogle sighnup me we user clicks Google Sign In button . its calls google sign in function which internlly calls a function though supabase (present in auth.ts file in services folder in frontend. ) 
after sign in through google is done then it redirexts to /autchCallbackk route as configured in sign with google function. A
Auth callback component me we have readOautherror function whihc reads error from url if there is any and displays or throw error .  
then we have this compopent where we retriev esession from oauth andn we call a backend function to verify it and then according to response received we display or render the UI , conditional rendering . also we take care that if auth process has ben completed or not , same for useeffect has een completed or not because due to async function of  verification , we should not show outdated info . thsi istaken care using use State and use effecyt and use ref hooks . 
uder lib folder , we have a supabase file whic creates a supabase client  . 
we have another file under same folder which api client creation f axios wuith some configuration whihc tells that req is of json body type . it works like postman
also we have a verify with backend function which accepts access tokena dn verify it with backend using a req on api/auth/verify path . 
app file we do routing ki kaunsa route pe kaunsa component render krna hai . 
index.css me we have all styling configurations . 
main file we have app rendered by wrapping around context provider 
we hav e also used  contextapi and used a custom hook . they are inside context folder , useAuth is custom hook inside it whihc just use useContext and returns the context  nothing else . we are storing session  information using Oauth event listener whihc is always connected if the provider is mounted nd as soon somethignchanges , it sets the session latest one and if component gets mounted then we unsubscribe the listener . Also , we retrieve the alue using useMemo hook to memoize it and only recreate if session or loading state changes . and session info is then transferred using contextProvider to the app . 

In backend we have app file where we create server and import it and also apply importamnt middlewars like cors , json() , and other reqd middlewares for configurations of requests and also configure cors settings . also do ome routing , like is path pe aye to ye vala router handle kre in request ko .
In config file of supabase folder , we configure and create upabase clients and also apply real time web socket configurations to keep the app updated without refreshing . also we create a user client whihc takes access token and interact with only that entry in db due to rls policies of supabase 
we have authRoutes file under router folder which gets mounted on a part of api as decided in app . so on api/auth/verify pe router decided kya krna hai there we apply middlewares and cntrollers in a fixed sequence as decided .   
we have verifuyAuth middleware in backend whih takes the bearer tpken or access tkoen from authorization headers from req and then chek user indb through supabase and attaches accestoken ,user and pass on to next middleware wih is checks email format and then attaches that email too in req 
we have some funtions in authService.ts file in services flder where we select user from db , checks if availabl or not and decuide first time user or not , all this is used inside middlewares . 'then finally we exeecute verifyAuth function jisme we prepare drafts according to first time user or not and all . That was the flow as of now !
( verify auth function me we check the auth requirements and if available ten proceed for checking if first time user or not else return ) 

Then after auth to apply and integrate Registration for the first time user : Inside AuthCallback component we conditionally rendered registration form component if the status was verified with bckend and then profile required . we shift user to registration form  
we have a registerProfile with backend function whihc makes a req with access token using apiClient to api/auth/register where then backend runs middlewares and controllers to register the user after verification . 
in registration form , we displyed read only from draft and and a confirm button to confirm the registration . if info was there (student id ) only then user was allowed to confirm and on confirmation we then we shift  user to dashboard . we get to knwo if the user is fiirst time or already exists through a functin getProfile and Response which through supabase checks if a rofile with those cred exits or not and then we render components and UI accordingly in AuthCallback file . 
In backend , updated router by adding a Post method req to api/auth/register route . nexr  we have registerAuthProfile which extracts info from req and proceed to register using registerStudentProfile function which actually registers by inserting profile into DB and handles edge cases and errors  .That's it till now . 

navigate me path ke saath we ca ass a setting that is replace : true object whic blocks going back from that page 

For my Profile section : kuch nhi we got session , loading statae and othe rinfop useAuth hook , user id from session , then we used useeffect to fetch user profile from db , inside fetch profile function first we check if user exists or not through supabase and if exists then we according to the cases rendered the UI conditionally . That's it , values came from db of that user . 

deployed application backend on render , frontend on vercel and db on supabase . 
