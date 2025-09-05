export class Matrix {
  constructor(rows, cols) {
    this.rows = rows;
    this.cols = cols;
    this.data = new Array(rows).fill().map(() => new Array(cols).fill(0));
  }

  static fromObject(obj) {
    if (!obj) return null;
    const result = new Matrix(obj.rows, obj.cols);
    result.data = obj.data;
    return result;
  }
  print() {
    for (let i = 0; i < this.rows; i++) {
      console.log(this.data[i].map((val) => val.toFixed(4)));
    }
  }
  randomize() {
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.cols; j++) {
        this.data[i][j] = Math.random() * 2 - 1;
      }
    }
    return this;
  }
  copy() {
    const result = new Matrix(this.rows, this.cols);
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.cols; j++) {
        result.data[i][j] = this.data[i][j];
      }
    }
    return result;
  }
  toArray() {
    const result = [];
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.cols; j++) {
        result.push(this.data[i][j]);
      }
    }
    return result;
  }
  add(V) {
    if (V instanceof Matrix) {
      if (V.rows !== this.rows || V.cols !== this.cols) {
        throw new Error(
          `dimension non compatible A(${this.rows},${this.cols})+B(${V.rows},${V.cols}) is impossible`,
        );
      }
      for (let i = 0; i < this.rows; i++) {
        for (let j = 0; j < this.cols; j++) {
          this.data[i][j] += V.data[i][j];
        }
      }
    } else if (isFinite(V)) {
      for (let i = 0; i < this.rows; i++) {
        for (let j = 0; j < this.cols; j++) {
          this.data[i][j] += V;
        }
      }
    } else {
      throw new Error("add function expect Matrix or number got: ", typeof V);
    }
    return this;
  }

  multiply(V) {
    if (V instanceof Matrix) {
      if (V.rows !== this.rows || V.cols !== this.cols) {
        throw new Error(
          `dimension non compatible A(${this.rows},${this.cols})*B(${V.rows},${V.cols}) is impossible`,
        );
      }
      for (let i = 0; i < this.rows; i++) {
        for (let j = 0; j < this.cols; j++) {
          this.data[i][j] *= V.data[i][j];
        }
      }
    } else if (isFinite(V)) {
      for (let i = 0; i < this.rows; i++) {
        for (let j = 0; j < this.cols; j++) {
          this.data[i][j] *= V;
        }
      }
    } else {
      throw new Error(
        "multiply function expect Matrix or number got: ",
        typeof V,
      );
    }
    return this;
  }
  transpose() {
    const result = new Matrix(this.cols, this.rows);
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.cols; j++) {
        result.data[j][i] = this.data[i][j];
      }
    }
    return result;
  }
  map(func) {
    const result = new Matrix(this.rows, this.cols);
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.cols; j++) {
        result.data[i][j] = func(this.data[i][j]);
      }
    }
    return result;
  }
  static fromArray(array = []) {
    const result = new Matrix(array.length, 1);
    for (let i = 0; i < array.length; i++) {
      result.data[i][0] = array[i];
    }
    return result;
  }
  static dot(A, B) {
    if (!(A instanceof Matrix) || !(B instanceof Matrix)) {
      throw new Error(
        `dot function expect two matrices got ${typeof A} and ${typeof B}`,
      );
    }
    if (A.cols !== B.rows) {
      throw new Error(
        `dimension mismatch: A(${A.rows},${A.cols}).B(${B.rows},${B.cols}) is impossible`,
      );
    }
    const result = new Matrix(A.rows, B.cols);
    for (let i = 0; i < A.rows; i++) {
      for (let j = 0; j < B.cols; j++) {
        let sum = 0;
        for (let k = 0; k < A.cols; k++) {
          sum += A.data[i][k] * B.data[k][j];
        }
        result.data[i][j] = sum;
      }
    }

    return result;
  }
  static subtract(A, B) {
    if (!(A instanceof Matrix) || !(B instanceof Matrix)) {
      throw new Error(
        `subtract function expect two matrices got ${typeof A} and ${typeof B}`,
      );
    }
    if (A.rows !== B.rows || A.cols !== B.cols) {
      throw new Error(
        `dimension mismatch: A(${A.rows},${A.cols})-B(${B.rows},${B.cols}) is impossible`,
      );
    }
    const result = new Matrix(A.rows, A.cols);
    for (let i = 0; i < A.rows; i++) {
      for (let j = 0; j < A.cols; j++) {
        result.data[i][j] = A.data[i][j] - B.data[i][j];
      }
    }
    return result;
  }
}
