import React from 'react'
import { Environment, Lightformer } from '@react-three/drei'

const StudioLights = () => {
    return (
        <group name='lights'>
            <Environment resolution={256} >
                <group>
                    <Lightformer
                        type="rect"
                        intensity={10}
                        position={[-10, 5, -5]}
                        scale={10}
                        rotation-y={[Math.PI / 2]}
                    />
                    <Lightformer
                        type="rect"
                        intensity={10}
                        position={[10, 5, 1]}
                        scale={10}
                        rotation-y={[Math.PI * 0.5]}
                    />
                </group>
            </Environment>
        </group>

    )
}

export default StudioLights