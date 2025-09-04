import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  constructor(private httpclient: HttpClient){}

  title = 'Angularhttp';
  jsonPlaceholder = "https://jsonplaceholder.typicode.com/todos";
  data:any = [];
  myEndPoint = "http://localhost:3000/Students";
  MobileValue =1;

  //subscribe & Initialize data
  // ngOnInit():void {
  //   this.httpclient.get("https://jsonplaceholder.typicode.com/todos").subscribe((data)=>{
  //     console.log(data);
  //   })

  // }

   ngOnInit():void {
    // let endpoint = this.httpclient.get(this.jsonPlaceholder);
    // endpoint.subscribe((data)=>{
    //   console.log("Now in my project i.e.Angularhttp ", data);
    //   this.data = data;
    // })

    //this one we created ourselves from json file
    let myanotherendpoint = this.httpclient.get(this.myEndPoint, {
      // headers:{
      //   "subjectname" : "Angular",
      //   "Authorization": "qeiejirsfsjdisuyfd"
      // },
      // params:{
      //   "customername" : "John",
      //   "age" : 60

      // }
    });
    myanotherendpoint.subscribe((result)=>{
 console.log("Now in my project i.e.Angularhttp ", result);
    })

    

  }
  //create data (taking example as mobile)

  evtManageMobile(){
      let newMobile = {"id": "4", "Brand": "Nothing", "Price": 60000}
      let newMobile1 = {"id": "7", "Brand": "Apple", "Price": 100000}
    
    
    //pass this value to the end-point
    this.httpclient.post("http://localhost:3000/Mobiles", newMobile1).subscribe((result1)=>{
      console.log("New mobile inserted");
      console.log(result1);
    })
  }

  //get data
  GetDetailsByID(id:any){
    let Mobile  = `http://localhost:3000/Mobiles/${id}`;
    this.httpclient.get(Mobile).subscribe((result2)=>{
      console.log(result2);
    })
  }
//update data
  UpdateDetailsByID(id:any){
    let Mobile  = `http://localhost:3000/Mobiles/${id}`;
    let body = {
      "Brand": "IQ",
      "Price": 56000,
      "Location": "Raipur"
    }
    this.httpclient.put(Mobile,body).subscribe((result4)=>{
      console.log(result4);
    })
  }
//update only few records
  PatchByID(id:any){
    let Mobile  = `http://localhost:3000/Mobiles/${id}`;
    let body = {
      "Price": 89000,
    }
    this.httpclient.patch(Mobile,body).subscribe((result5)=>{
      console.log(result5);
  })
}
//delete data
Delete(id:any){
  let Mobile  = `http://localhost:3000/Mobiles/${id}`;
  this.httpclient.delete(Mobile).subscribe((result6)=>{
    console.log(result6);
  })
}
}
