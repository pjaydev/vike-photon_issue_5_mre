declare global {

    namespace Express {
        interface Request {
            myCustomProperty: string;
        }
    }

    namespace Vike {
        interface Photon {
            server: "express";
        }
    }
}

export {};
