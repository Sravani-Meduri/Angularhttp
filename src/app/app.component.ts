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

  //subscribe & Initialize data
  // ngOnInit():void {
  //   this.httpclient.get("https://jsonplaceholder.typicode.com/todos").subscribe((data)=>{
  //     console.log(data);
  //   })

  // }

   ngOnInit():void {
    let endpoint = this.httpclient.get(this.jsonPlaceholder);
    endpoint.subscribe((data)=>{
      console.log("Now in my project i.e.Angularhttp ", data);
      this.data = data;
    })

  }
}
