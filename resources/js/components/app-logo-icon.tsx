import { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <>
            <div className="mb-1 flex h-14 w-14 items-center justify-center rounded-md shadow-sm ring-1 ring-primary/20">
                <img
                  src="/favicon-32x32.png" 
                  alt="aervel"
                  className="h-12 w-12 object-contain"
                />
              </div>
        </>
    );
}