// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, FormControl, FormArray, Validators, AbstractControl, ValidationErrors, AsyncValidatorFn, ReactiveFormsModule } from '@angular/forms';
// import { Observable, of } from 'rxjs';
// import { delay, map } from 'rxjs/operators';

// @Component({
//   selector: 'app-product-form',
//   imports: [ReactiveFormsModule],
//   templateUrl: 'product-form.component.html',
//   styleUrls: ['product-form.component.css']
// })
// export class ProductFormComponent implements OnInit {
//   productForm!: FormGroup;
//   categories = ['electronics', 'clothing', 'books', 'home'];

//   constructor(private fb: FormBuilder) { }

//   ngOnInit(): void {
//     this.productForm = this.fb.group({
//       name: [''],
//       description: ['', [Validators.maxLength(500)]],
//       price: [null, [Validators.required, Validators.min(1), Validators.pattern('^[0-9]+$')]],
//       category: ['', Validators.required],
//       inStock: [false, Validators.requiredTrue],
//       sku: ['', [Validators.required], [this.skuAsyncValidator()]],
//       tags: this.fb.array([]),
//       attributes: this.fb.group({})
//     });
//     this.productForm.get('category')!.valueChanges.subscribe(cat => this.onCategoryChange(cat));
//   }

//   skuAsyncValidator(): AsyncValidatorFn {
//     return (control: AbstractControl): Observable<ValidationErrors | null> => {
//       if (!control.value) return of(null);
//       // Імітація зайнятих SKU
//       const taken = ['SKU123', 'DEMO-1'];
//       return of(taken.includes(control.value)).pipe(
//         delay(800),
//         map(isTaken => (isTaken ? { skuTaken: true } : null))
//       );
//     };
//   }

//   get tags(): FormArray {
//     return this.productForm.get('tags') as FormArray;
//   }

//   get attributes(): FormGroup {
//     return this.productForm.get('attributes') as FormGroup;
//   }

//   onCategoryChange(category: string): void {
//     let attrs: { [key: string]: any } = {};
//     if (category === 'electronics') {
//       attrs = {
//         brand: ['', Validators.required],
//         warrantyMonths: [null, [Validators.min(0)]],
//         powerUsage: ['', Validators.pattern('^[0-9]+$')]
//       };
//     } else if (category === 'books') {
//       attrs = {
//         author: ['', Validators.required],
//         pages: [null, [Validators.min(1)]],
//         language: ['', Validators.required]
//       };
//     } else {
//       attrs = {};
//     }
//     this.productForm.setControl('attributes', this.fb.group(attrs));
//   }

//   onSubmit(): void {
//     if (this.productForm.valid) {
//       console.log('Form Value:', this.productForm.value);
//       console.log('Form Valid:', this.productForm.valid);
//     } else {
//       this.productForm.markAllAsTouched();
//     }
//   }
// }


import { Component, OnInit } from '@angular/core';
import { JsonPipe } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  FormControl,
  FormArray,
  Validators,
  AbstractControl,
  ValidationErrors,
  ValidatorFn,
  AsyncValidatorFn,
  ReactiveFormsModule,
} from '@angular/forms';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

/**
 * Задача 2: Кастомний валідатор, який забороняє вказані слова (зокрема 'test' та 'demo').
 * Повертає { forbiddenWord: { word } }, щоб у шаблоні можна було вивести конкретне слово.
 */
export function forbiddenWordsValidator(forbiddenWords: string[]): ValidatorFn {
  // Нормалізуємо заборонені слова до нижнього регістру для пошуку без урахування регістру
  const normalizedForbidden = forbiddenWords.map((word) => word.toLowerCase());

  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    // Якщо значення не рядок або порожнє після trim — не блокуємо (required обробить порожнє поле)
    if (typeof value !== 'string' || !value.trim()) {
      return null;
    }

    const lowerValue = value.toLowerCase();
    const matchedWord = normalizedForbidden.find((word) =>
      lowerValue.includes(word)
    );

    // Якщо знайдено заборонене слово — повертаємо об'єкт помилки з назвою слова
    return matchedWord ? { forbiddenWord: { word: matchedWord } } : null;
  };
}

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: 'product-form.component.html',
  styleUrls: ['product-form.component.css'],
})
export class ProductFormComponent implements OnInit {
  productForm!: FormGroup;
  categories = ['electronics', 'clothing', 'books', 'home'];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.productForm = this.fb.group({
      // Задача 1 + Задача 2: обов'язкове поле, мінімум 3 символи та заборона слів 'test' і 'demo'
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          forbiddenWordsValidator(['test', 'demo']),
        ],
      ],
      description: ['', [Validators.maxLength(500)]],
      price: [
        null,
        [Validators.required, Validators.min(1), Validators.pattern('^[0-9]+$')],
      ],
      category: ['', Validators.required],
      inStock: [false, Validators.requiredTrue],
      // Задача 1: додано синхронний валідатор шаблону SKU (великі латинські літери, цифри та дефіс)
      // поруч із вашим існуючим асинхронним валідатором skuAsyncValidator()
      sku: [
        '',
        [Validators.required, Validators.pattern('^[A-Z0-9-]+$')],
        [this.skuAsyncValidator()],
      ],
      // Задача 3: FormArray для тегів продукту
      tags: this.fb.array([]),
      attributes: this.fb.group({}),
    });

    this.productForm
      .get('category')!
      .valueChanges.subscribe((cat) => this.onCategoryChange(cat));
  }

  skuAsyncValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      if (!control.value) return of(null);
      // Імітація зайнятих SKU
      const taken = ['SKU123', 'DEMO-1'];
      return of(taken.includes(control.value)).pipe(
        delay(800),
        map((isTaken) => (isTaken ? { skuTaken: true } : null))
      );
    };
  }

  // Зручні геттери для доступу до контролів у шаблоні та методах класу
  get nameControl(): AbstractControl | null {
    return this.productForm.get('name');
  }

  get skuControl(): AbstractControl | null {
    return this.productForm.get('sku');
  }

  get tags(): FormArray {
    return this.productForm.get('tags') as FormArray;
  }

  // Допоміжний геттер для типізованого доступу до окремого контролу тегу в шаблоні
  getTagControl(index: number): FormControl {
    return this.tags.at(index) as FormControl;
  }

  get attributes(): FormGroup {
    return this.productForm.get('attributes') as FormGroup;
  }

  /**
   * Задача 3: Додає новий контрол тегу до FormArray.
   * Кожен тег обов'язковий і має містити щонайменше 2 символи.
   */
  addTag(initialValue = ''): void {
    const tagControl = this.fb.control(initialValue, [
      Validators.required,
      Validators.minLength(2),
    ]);
    this.tags.push(tagControl);
  }

  /**
   * Задача 3: Видаляє тег із FormArray за його індексом.
   */
  // removeTag(index: number): void {
  //   if (index >= 0 && index < this.tags.length) {
  //     this.tags.removeAt(index);
  //   }
  // }


/**
 * Видаляє тег з FormArray за його індексом після підтвердження користувача.
 */
removeTag(index: number): void {
  if (index < 0 || index >= this.tags.length) {
    return;
  }

  const tagValue = this.tags.at(index).value;
  const label = typeof tagValue === 'string' && tagValue.trim()
    ? `«${tagValue.trim()}»`
    : `#${index + 1}`;

  if (confirm(`Ви дійсно хочете видалити тег ${label}?`)) {
    this.tags.removeAt(index);
  }
}



  onCategoryChange(category: string): void {
    let attrs: { [key: string]: any } = {};
    if (category === 'electronics') {
      attrs = {
        brand: ['', Validators.required],
        warrantyMonths: [null, [Validators.min(0)]],
        powerUsage: ['', Validators.pattern('^[0-9]+$')],
      };
    } else if (category === 'books') {
      attrs = {
        author: ['', Validators.required],
        pages: [null, [Validators.min(1)]],
        language: ['', Validators.required],
      };
    } else {
      attrs = {};
    }
    this.productForm.setControl('attributes', this.fb.group(attrs));
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      console.log('Form Value:', this.productForm.value);
      console.log('Form Valid:', this.productForm.valid);
    } else {
      // Позначає всі поля (включно з елементами FormArray tags), щоб показати помилки
      this.productForm.markAllAsTouched();
    }
  }
}