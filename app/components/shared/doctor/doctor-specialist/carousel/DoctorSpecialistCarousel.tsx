import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import styled from '@emotion/styled'

// Sample doctor data
const doctorSpecialists = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiologist',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face',
    experience: '15 years',
    rating: 4.9
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    specialty: 'Neurologist',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face',
    experience: '12 years',
    rating: 4.8
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    specialty: 'Dermatologist',
    image: 'https://images.unsplash.com/photo-1594824716539-59a69783cbe1?w=300&h=300&fit=crop&crop=face',
    experience: '10 years',
    rating: 4.9
  },
  {
    id: 4,
    name: 'Dr. David Kim',
    specialty: 'Orthopedic Surgeon',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=300&fit=crop&crop=face',
    experience: '18 years',
    rating: 4.7
  },
  {
    id: 5,
    name: 'Dr. Lisa Thompson',
    specialty: 'Pediatrician',
    image: 'https://images.unsplash.com/photo-1609613398027-a4a333b8b4b8?w=300&h=300&fit=crop&crop=face',
    experience: '8 years',
    rating: 4.9
  }
]

const Container = styled.div`
  width: 100%;
  margin: 1em auto;
`

const CarouselContainer = styled.div`
  width: 100%;
  height: 400px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: visible; /* show shadow outside container */
`

const CardContainer = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
`

const Card = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2); /* stronger shadow */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  text-align: center;
  cursor: grab;

  &:active {
    cursor: grabbing;
  }
`

const DoctorImage = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 1rem;
  border: 3px solid #f0f0f0;
`

const DoctorName = styled.h3`
  font-size: 1.4rem;
  font-weight: 700;
  color: #2d3748;
  margin: 0 0 0.5rem 0;
`

const Specialty = styled.p`
  font-size: 1rem;
  color: #667eea;
  font-weight: 600;
  margin: 0 0 1.5rem 0;
`

const Details = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
`

const DetailItem = styled.div`
  text-align: center;
`

const DetailLabel = styled.p`
  font-size: 0.8rem;
  color: #a0aec0;
  margin: 0 0 0.2rem 0;
`

const DetailValue = styled.p`
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  margin: 0;
`

const DotsContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 2rem;
`

const Dot = styled(motion.button)<{ isActive: boolean }>`
  border: none;
  border-radius: 50%;
  cursor: pointer;
  background: ${props => props.isActive ? 'var(--color-highlight)' : '#FACCC5'};
  transition: background 0.3s ease;

  &:hover {
    background: ${props => props.isActive ? 'var(--color-highlight)' : '#FACCC5'};
  }
`

const DoctorSpecialistCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [dragStartX, setDragStartX] = useState(0)

  // Auto-play effect (slower)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % doctorSpecialists.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleDragStart = (_: any, info: any) => {
    setDragStartX(info.point.x)
  }

  const handleDragEnd = (_: any, info: any) => {
    const dragDistance = info.point.x - dragStartX
    const threshold = 50

    if (dragDistance > threshold) {
      setCurrentIndex(prev => prev === 0 ? doctorSpecialists.length - 1 : prev - 1)
    } else if (dragDistance < -threshold) {
      setCurrentIndex(prev => (prev + 1) % doctorSpecialists.length)
    }
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const getDotSize = (index: number) => {
    const distance = Math.abs(currentIndex - index)
    const minDistance = Math.min(distance, doctorSpecialists.length - distance)
    if (minDistance === 0) return 12
    if (minDistance === 1) return 8
    if (minDistance === 2) return 4
    return 4
  }

  return (
    <Container>
      <CarouselContainer>
        <CardContainer>
          {doctorSpecialists.map((doctor, index) => (
          <Card
  key={doctor.id}
  initial={{ opacity: 0, scale: 0.9, x: index < currentIndex ? -100 : 100 }}
  animate={{
    opacity: index === currentIndex ? 1 : 0,
    scale: index === currentIndex ? 1 : 0.9,
    x: 0,
    zIndex: index === currentIndex ? 2 : 1
  }}
  transition={{ duration: 0.5 }}
  drag="x"
  dragElastic={0.2}      // allows smooth drag
  onDragStart={handleDragStart}
  onDragEnd={handleDragEnd}
  whileDrag={{ scale: 0.98 }}  // slight shrinking while dragging
>

              <DoctorImage src={doctor.image} alt={doctor.name} />
              <DoctorName>{doctor.name}</DoctorName>
              <Specialty>{doctor.specialty}</Specialty>
              <Details>
                <DetailItem>
                  <DetailLabel>Experience</DetailLabel>
                  <DetailValue>{doctor.experience}</DetailValue>
                </DetailItem>
                <DetailItem>
                  <DetailLabel>Rating</DetailLabel>
                  <DetailValue>⭐ {doctor.rating}</DetailValue>
                </DetailItem>
              </Details>
            </Card>
          ))}
        </CardContainer>
      </CarouselContainer>

      <DotsContainer>
        {doctorSpecialists.map((_, index) => (
          <Dot
            key={index}
            isActive={index === currentIndex}
            onClick={() => goToSlide(index)}
            animate={{
              width: getDotSize(index),
              height: getDotSize(index)
            }}
            transition={{ duration: 0.2 }}
          />
        ))}
      </DotsContainer>
    </Container>
  )
}

export default DoctorSpecialistCarousel
