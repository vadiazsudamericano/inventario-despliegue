import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements OnInit {
  items: any[] = [];
  itemsFiltrados: any[] = [];
  nuevoProducto = { producto: '', stock: 0, precio: 0 };
  private apiUrl = '/api/items';

  constructor(private http: HttpClient) {}

  ngOnInit() { this.obtener(); }

  get totalStock() {
    return this.items.reduce((acc, item) => acc + item.stock, 0);
  }

  obtener() {
    this.http.get<any[]>(this.apiUrl).subscribe(data => {
      this.items = data;
      this.itemsFiltrados = data;
    });
  }

  guardar() {
    if (!this.nuevoProducto.producto) return;
    this.http.post(this.apiUrl, this.nuevoProducto).subscribe(() => {
      this.obtener();
      this.nuevoProducto = { producto: '', stock: 0, precio: 0 };
    });
  }

  eliminar(id: any) {
  this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
    this.obtener(); // Refresca la lista automáticamente tras borrar
  });
}

  filtrar(event: any) {
    const term = event.target.value.toLowerCase();
    this.itemsFiltrados = this.items.filter(i => 
      i.producto.toLowerCase().includes(term)
    );
  }
}