import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-cars',
  imports: [], //aquí van las dependencias/paquetes/modulos y componentes.
  templateUrl: './cars.html',
  styleUrl: './cars.css',
})


export class Cars implements OnInit{
  ngOnInit(): void {

    //aqui se ejecutan las funciones nada mas iniciar el programa
    this.pushImage();

    console.log("se ha ejecutado")
  }

  imagen1:string = "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExMmRmMXJ4MjV4NzBlM2prbHk1cmR2cnI0dzh3ZGhuOGc4a2xscjRsaiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/pmBQnqb9QpXkA/giphy.gif";
  imagen2:string = "https://i.imgur.com/rBgRpDc.gif";
  imagen3:string = "https://p16-comment-sign-sg.tiktokcdn.com/tos-alisg-i-zt8igodiya-sg/c05b8eeb2263491d9242e6a1ee75d612~tplv-jj85edgx6n-image-origin.jpeg?dr=8569&refresh_token=803c279b&x-expires=1776538800&x-signature=Z3TgnnU1DS2doKl6mvz0ZyBSBWo%3D&t=67a6c45e&ps=a0626fcd&shp=ff37627b&shcp=ff37627b&idc=my3";



  qwe:any[] = [];
  //especificamos que es un array, y la dejamos vacía []


  pushImage(){
    this.qwe.push(this.imagen1);
    this.qwe.push(this.imagen2);
    this.qwe.push(this.imagen3);

  }
}
