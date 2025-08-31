// @ts-check

/**
 * Implement the classes etc. that are needed to solve the
 * exercise in this file. Do not forget to export the entities
 * you defined so they are available for the tests.
 */

export function Size(width = 80, height = 60) {
    this.width = width;
    this.height = height;
}

Size.prototype.resize = function (width, height) {
    this.width = width;
    this.height = height;
}

export function Position(x = 0, y = 0) {
    this.x = x;
    this.y = y;
}

Position.prototype.move = function (x, y) {
    this.x = x;
    this.y = y;
}

export class ProgramWindow {
    constructor() {
        this._screenSize = new Size(800, 600);
        this._size = new Size();
        this._position = new Position();
    }

    get screenSize() {
        return this._screenSize;
    }

    get size() {
        return this._size;
    }

    get position() {
        return this._position;
    }

    resize(size) {
        if (size.width < 1) { size.resize(1, size.height) }
        if (size.height < 1) { size.resize(size.width, 1) }

        const maxWidth = this._screenSize.width - this._position.x;
        const maxHeight = this._screenSize.height - this._position.y;

        if (size.width > maxWidth) { size.resize(maxWidth, size.height)}
        if (size.height > maxHeight) { size.resize(size.width, maxHeight) }

        this._size = size;
    }

    move(position) {
        if (position.x < 0) { position.move(0, position.y) }
        if (position.y < 0) { position.move(position.x, 0) }
        
        const maxX = this._screenSize.width - this._size.width;
        const maxY = this._screenSize.height - this._size.height;
        
        if (position.x > maxX) { position.move(maxX, position.y) }
        if (position.y > maxY) { position.move(position.x, maxY) }
        
        this._position = position;
    }

}

export const changeWindow = (programWindow) => {
    programWindow.resize(new Size(400, 300));
    programWindow.move(new Position(100, 150))

    return programWindow;
}