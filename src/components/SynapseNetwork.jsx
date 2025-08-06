import {useMemo, useRef} from "react";
import {useFrame} from "@react-three/fiber";

function SynapseNetwork() {
    const pointsRef = useRef();
    const linesRef = useRef();

    const { positions, connections, colors } = useMemo(() => {
        const nodeCount = 80;
        const positions = [];
        const connections = [];
        const colors = [];

        for (let i = 0; i < nodeCount; i++) {
            positions.push(
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 10
            );
        }

        for (let i = 0; i < nodeCount; i++) {
            for (let j = i + 1; j < nodeCount; j++) {
                const dx = positions[i * 3] - positions[j * 3];
                const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
                const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
                const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (distance < 4 && Math.random() > 0.7) {
                    connections.push(
                        positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
                        positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
                    );

                    const intensity = Math.random();
                    colors.push(
                        0.2 + intensity * 0.8, 0.4 + intensity * 0.6, 1.0,
                        0.2 + intensity * 0.8, 0.4 + intensity * 0.6, 1.0
                    );
                }
            }
        }

        return { positions, connections, colors };
    }, []);

    useFrame((state) => {
        if (pointsRef.current) {
            const time = state.clock.elapsedTime;
            const posArray = pointsRef.current.geometry.attributes.position.array;

            for (let i = 0; i < posArray.length; i += 3) {
                posArray[i + 1] += Math.sin(time * 2 + i) * 0.01;
            }
            pointsRef.current.geometry.attributes.position.needsUpdate = true;
        }

        if (linesRef.current) {
            const time = state.clock.elapsedTime;
            const colorArray = linesRef.current.geometry.attributes.color.array;

            for (let i = 0; i < colorArray.length; i += 3) {
                const pulse = (Math.sin(time * 3 + i * 0.1) + 1) * 0.5;
                colorArray[i] = 0.2 + pulse * 0.8; // R
                colorArray[i + 1] = 0.4 + pulse * 0.6; // G
                colorArray[i + 2] = 1.0; // B
            }
            linesRef.current.geometry.attributes.color.needsUpdate = true;
        }
    });

    return (
        <group>
            {/* Synapse nodes */}
            <points ref={pointsRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={positions.length / 3}
                        array={new Float32Array(positions)}
                        itemSize={3}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={0.1}
                    color="#60a5fa"
                    transparent
                    opacity={0.8}
                    sizeAttenuation={true}
                />
            </points>

            <lineSegments ref={linesRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={connections.length / 3}
                        array={new Float32Array(connections)}
                        itemSize={3}
                    />
                    <bufferAttribute
                        attach="attributes-color"
                        count={colors.length / 3}
                        array={new Float32Array(colors)}
                        itemSize={3}
                    />
                </bufferGeometry>
                <lineBasicMaterial
                    vertexColors
                    transparent
                    opacity={0.4}
                    linewidth={1}
                />
            </lineSegments>
        </group>
    );
}

export default SynapseNetwork;