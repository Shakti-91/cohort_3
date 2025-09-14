class circle{
    constructor(radius,color){
        this.radius=radius;
        this.color=color;
    }

     area() {
      return Math.PI*this.radius*this.radius;
    }
}

const Circle=new circle(7,"red");
console.log(Circle.area());
console.log("color of Circle is "+Circle.color);
Circle.color="blue";
console.log("color of Circle is "+Circle.color);

class Shape {
    constructor(color) {
        this.color = color;
    }

    paint() {
			console.log(`Painting with color ${this.color}`);
    }

    area() {
        throw new Error('The area method must be implemented in the subclass');
    }

    getDescription() {
        return `A shape with color ${this.color}`;
    }
}

class Rectangle extends Shape {
    constructor(width, height, color) {
        super(color);  // Call the parent class constructor to set the color
        this.width = width;
        this.height = height;
    }

    area() {
        return this.width * this.height;
    }

    getDescription() {
        return `A rectangle with width ${this.width}, height ${this.height}, and color ${this.color}`;
    }
}

const rectAA=new Rectangle(8,3,"red");
console.log(rectAA.area());
console.log(rectAA.getDescription());
rectAA.paint();

const now=new Date();
console.log(now.toISOString());