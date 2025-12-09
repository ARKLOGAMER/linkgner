import * as fc from 'fast-check'

// Feature: scify-connect, Property 1: Handle uniqueness validation
// Validates: Requirements 1.2

// Feature: scify-connect, Property 2: Profile creation with valid handle
// Validates: Requirements 1.3

// Feature: scify-connect, Property 3: Handle immutability
// Validates: Requirements 1.5, 2.5

// Type definitions
interface Profile {
  id: string
  handle: string
  full_name?: string | null
  role?: string | null
  tagline?: string | null
  bio?: string | null
  avatar_url?: string | null
  created_at?: string
}

// Mock database state
class MockDatabase {
  private profiles: Map<string, Profile> = new Map()
  private handleIndex: Set<string> = new Set()

  async checkHandleExists(handle: string): Promise<boolean> {
    return this.handleIndex.has(handle.toLowerCase())
  }

  async createProfile(userId: string, handle: string): Promise<{ success: boolean; error?: string }> {
    const normalizedHandle = handle.toLowerCase()
    
    // Check if handle already exists
    if (this.handleIndex.has(normalizedHandle)) {
      return { success: false, error: 'Handle already taken' }
    }

    // Check if user already has a profile
    if (this.profiles.has(userId)) {
      return { success: false, error: 'Profile already exists' }
    }

    // Create profile
    const profile: Profile = {
      id: userId,
      handle: normalizedHandle,
      created_at: new Date().toISOString(),
    }

    this.profiles.set(userId, profile)
    this.handleIndex.add(normalizedHandle)

    return { success: true }
  }

  async getProfile(userId: string): Promise<Profile | null> {
    return this.profiles.get(userId) || null
  }

  async updateProfile(userId: string, updates: Partial<Profile>): Promise<{ success: boolean; error?: string }> {
    const profile = this.profiles.get(userId)
    
    if (!profile) {
      return { success: false, error: 'Profile not found' }
    }

    // Handle is immutable - attempting to update it should fail or be ignored
    if (updates.handle && updates.handle !== profile.handle) {
      return { success: false, error: 'Handle cannot be modified' }
    }

    // Update other fields
    const updatedProfile = {
      ...profile,
      ...updates,
      handle: profile.handle, // Ensure handle stays the same
      id: profile.id, // Ensure id stays the same
    }

    this.profiles.set(userId, updatedProfile)
    return { success: true }
  }

  clear() {
    this.profiles.clear()
    this.handleIndex.clear()
  }
}

// Generators
const validHandleGenerator = fc.stringMatching(/^[a-zA-Z0-9_-]{3,20}$/)
const userIdGenerator = fc.uuid()

describe('Handle Properties', () => {
  let db: MockDatabase

  beforeEach(() => {
    db = new MockDatabase()
  })

  describe('Property 1: Handle uniqueness validation', () => {
    it('should reject duplicate handles', async () => {
      await fc.assert(
        fc.asyncProperty(
          validHandleGenerator,
          userIdGenerator,
          userIdGenerator,
          async (handle, userId1, userId2) => {
            // Ensure different user IDs
            fc.pre(userId1 !== userId2)

            // First user creates profile with handle
            const result1 = await db.createProfile(userId1, handle)
            expect(result1.success).toBe(true)

            // Second user attempts to use same handle
            const result2 = await db.createProfile(userId2, handle)
            
            // Property: Second attempt should fail due to duplicate handle
            expect(result2.success).toBe(false)
            expect(result2.error).toContain('Handle already taken')

            // Verify only first profile exists
            const profile1 = await db.getProfile(userId1)
            const profile2 = await db.getProfile(userId2)
            
            expect(profile1).not.toBeNull()
            expect(profile1?.handle).toBe(handle.toLowerCase())
            expect(profile2).toBeNull()

            db.clear()
            return true
          }
        ),
        { numRuns: 100 }
      )
    })

    it('should accept unique handles', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.array(fc.tuple(userIdGenerator, validHandleGenerator), { minLength: 1, maxLength: 10 }),
          async (userHandlePairs) => {
            // Ensure all handles are unique
            const handles = userHandlePairs.map(([_, handle]) => handle.toLowerCase())
            const uniqueHandles = new Set(handles)
            fc.pre(handles.length === uniqueHandles.size)

            // Ensure all user IDs are unique
            const userIds = userHandlePairs.map(([userId, _]) => userId)
            const uniqueUserIds = new Set(userIds)
            fc.pre(userIds.length === uniqueUserIds.size)

            // Property: All unique handles should be accepted
            for (const [userId, handle] of userHandlePairs) {
              const result = await db.createProfile(userId, handle)
              expect(result.success).toBe(true)

              // Verify profile was created
              const profile = await db.getProfile(userId)
              expect(profile).not.toBeNull()
              expect(profile?.handle).toBe(handle.toLowerCase())
            }

            db.clear()
            return true
          }
        ),
        { numRuns: 100 }
      )
    })

    it('should handle case-insensitive uniqueness', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.stringMatching(/^[a-zA-Z]{3,20}$/), // Only letters for case testing
          userIdGenerator,
          userIdGenerator,
          async (baseHandle, userId1, userId2) => {
            fc.pre(userId1 !== userId2)

            // Create variations with different cases
            const handle1 = baseHandle.toLowerCase()
            const handle2 = baseHandle.toUpperCase()

            // First user creates profile
            const result1 = await db.createProfile(userId1, handle1)
            expect(result1.success).toBe(true)

            // Second user attempts with different case
            const result2 = await db.createProfile(userId2, handle2)

            // Property: Should reject due to case-insensitive uniqueness
            expect(result2.success).toBe(false)

            db.clear()
            return true
          }
        ),
        { numRuns: 100 }
      )
    })
  })

  describe('Property 2: Profile creation with valid handle', () => {
    it('should create profile with valid handle and user ID', async () => {
      await fc.assert(
        fc.asyncProperty(
          validHandleGenerator,
          userIdGenerator,
          async (handle, userId) => {
            // Property: Creating profile with valid handle should succeed
            const result = await db.createProfile(userId, handle)
            expect(result.success).toBe(true)

            // Verify profile exists in database
            const profile = await db.getProfile(userId)
            expect(profile).not.toBeNull()
            expect(profile?.id).toBe(userId)
            expect(profile?.handle).toBe(handle.toLowerCase())

            db.clear()
            return true
          }
        ),
        { numRuns: 100 }
      )
    })

    it('should normalize handle to lowercase', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.stringMatching(/^[a-zA-Z0-9_-]{3,20}$/),
          userIdGenerator,
          async (handle, userId) => {
            const result = await db.createProfile(userId, handle)
            expect(result.success).toBe(true)

            const profile = await db.getProfile(userId)
            
            // Property: Handle should always be stored in lowercase
            expect(profile?.handle).toBe(handle.toLowerCase())

            db.clear()
            return true
          }
        ),
        { numRuns: 100 }
      )
    })

    it('should prevent duplicate profile creation for same user', async () => {
      await fc.assert(
        fc.asyncProperty(
          userIdGenerator,
          validHandleGenerator,
          validHandleGenerator,
          async (userId, handle1, handle2) => {
            fc.pre(handle1.toLowerCase() !== handle2.toLowerCase())

            // Create first profile
            const result1 = await db.createProfile(userId, handle1)
            expect(result1.success).toBe(true)

            // Attempt to create second profile for same user
            const result2 = await db.createProfile(userId, handle2)

            // Property: User should only have one profile
            expect(result2.success).toBe(false)

            // Verify original profile still exists
            const profile = await db.getProfile(userId)
            expect(profile?.handle).toBe(handle1.toLowerCase())

            db.clear()
            return true
          }
        ),
        { numRuns: 100 }
      )
    })
  })

  describe('Property 3: Handle immutability', () => {
    it('should prevent handle modification after creation', async () => {
      await fc.assert(
        fc.asyncProperty(
          userIdGenerator,
          validHandleGenerator,
          validHandleGenerator,
          async (userId, originalHandle, newHandle) => {
            fc.pre(originalHandle.toLowerCase() !== newHandle.toLowerCase())

            // Create profile with original handle
            const createResult = await db.createProfile(userId, originalHandle)
            expect(createResult.success).toBe(true)

            // Attempt to update handle
            const updateResult = await db.updateProfile(userId, { handle: newHandle })

            // Property: Handle update should fail or be ignored
            expect(updateResult.success).toBe(false)

            // Verify handle remains unchanged
            const profile = await db.getProfile(userId)
            expect(profile?.handle).toBe(originalHandle.toLowerCase())

            db.clear()
            return true
          }
        ),
        { numRuns: 100 }
      )
    })

    it('should allow other profile fields to be updated while keeping handle immutable', async () => {
      await fc.assert(
        fc.asyncProperty(
          userIdGenerator,
          validHandleGenerator,
          fc.string({ minLength: 1, maxLength: 100 }),
          fc.string({ minLength: 1, maxLength: 50 }),
          async (userId, handle, fullName, role) => {
            // Create profile
            const createResult = await db.createProfile(userId, handle)
            expect(createResult.success).toBe(true)

            // Update other fields (not handle)
            const updateResult = await db.updateProfile(userId, {
              full_name: fullName,
              role: role,
            })

            // Property: Update should succeed
            expect(updateResult.success).toBe(true)

            // Verify handle unchanged but other fields updated
            const profile = await db.getProfile(userId)
            expect(profile?.handle).toBe(handle.toLowerCase())
            expect(profile?.full_name).toBe(fullName)
            expect(profile?.role).toBe(role)

            db.clear()
            return true
          }
        ),
        { numRuns: 100 }
      )
    })

    it('should keep handle unchanged even when explicitly included in update with same value', async () => {
      await fc.assert(
        fc.asyncProperty(
          userIdGenerator,
          validHandleGenerator,
          fc.string({ minLength: 1, maxLength: 100 }),
          async (userId, handle, fullName) => {
            // Create profile
            await db.createProfile(userId, handle)

            // Update with same handle value (should be allowed/ignored)
            const updateResult = await db.updateProfile(userId, {
              handle: handle,
              full_name: fullName,
            })

            // Property: Update should succeed when handle is unchanged
            expect(updateResult.success).toBe(true)

            // Verify handle and other fields
            const profile = await db.getProfile(userId)
            expect(profile?.handle).toBe(handle.toLowerCase())
            expect(profile?.full_name).toBe(fullName)

            db.clear()
            return true
          }
        ),
        { numRuns: 100 }
      )
    })
  })
})
