# we will cover in this code 

### GET /api/users  :- entire user data will return



### GET /api/users/1  :- get the data based on the id 1
### GET /api/users/2  :- get the data based on the id 2



POST  and PATCH and DELETE 
### POST    /api/users -> create a new user

### PATCH /api/users/1   -> Edit the user with id 1 

### DELETE /api/users/1 ->  delete the user with id 1 









=============================================
express.urlencoded :- parse incoming request 
extended : false  : without nested object 


 normal html form :- name=devendra&age=23  -> queryParaString

 req.body = {
    name:"Devendra",
    age:23
 }

===================================

extended : true  : nested data is coming 

complex data : user[name]=dev&user[age]= 25

req.body = {
    user:{
        name:"dev",
        age:25
    }
}